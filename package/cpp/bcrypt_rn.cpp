#include "bcrypt_rn.h"
#include <array>
#include <cmath>
#include <cstdlib> // arc4random_buf
#include <react/bridging/function.h>
#include <jsi/jsi.h>
#include <memory>
#include <optional>
#include <thread>
#include "node_blf.h"
#include "recognized_string.h"

namespace {

bool validateSalt(const char *salt) {

  if (!salt || *salt != '$') {
    return false;
  }

  // discard $
  salt++;

  if (*salt > BCRYPT_VERSION) {
    return false;
  }

  if (salt[1] != '$') {
    switch (salt[1]) {
      case 'a':
      case 'b':
        salt++;
        break;
      default:
        return false;
    }
  }

  // discard version + $
  salt += 2;

  if (salt[2] != '$') {
    return false;
  }

  int n = atoi(salt);
  if (n > 31 || n < 0) {
    return false;
  }

  if (((uint8_t)1 << (uint8_t)n) < BCRYPT_MINROUNDS) {
    return false;
  }

  salt += 3;
  if (strlen(salt) * 3 / 4 < BCRYPT_MAXSALT) {
    return false;
  }

  return true;
}

inline bool validate(const char *s1, const char *s2) {
  return strcmp(s1, s2) == 0;
}

}

namespace facebook::react {

bcrypt_rn::bcrypt_rn(std::shared_ptr<CallInvoker> jsInvoker)
  : NativeBcryptRNCxxSpec(std::move(jsInvoker)) {}

facebook::jsi::Value bcrypt_rn::compare(facebook::jsi::Runtime &rt,
                                       facebook::jsi::Object password,
                                       facebook::jsi::String encrypted) {
  auto promise = rt.global().getPropertyAsFunction(rt, "Promise");
  return promise.callAsConstructor(rt,
                                   facebook::jsi::Function::createFromHostFunction(rt,
                                                                                   facebook::jsi::PropNameID::forAscii(rt, "promiseArg"),
                                                                                   2,
                                                                                   [jsInvoker = this->jsInvoker_,
                                                                                    passwordStr = ::bcrypt_rn::RecognizedString(rt, password).getString(),
                                                                                    encryptedStr = encrypted.utf8(rt)](facebook::jsi::Runtime &rt_1,
																						                               const facebook::jsi::Value &thisValue,
																													   const facebook::jsi::Value *arguments,
																													   size_t count) -> facebook::jsi::Value {
                                     std::thread([jsInvoker,
                                                  resolver = AsyncCallback(rt_1, arguments[0].asObject(rt_1).asFunction(rt_1), jsInvoker),
                                                  passwordStr,
                                                  encryptedStr]() -> void {
                                       if(validateSalt(encryptedStr.c_str())) {
                                         char bcrypted[_PASSWORD_LEN];
                                         bcrypt(passwordStr.c_str(), passwordStr.length(), encryptedStr.c_str(), bcrypted);

                                         resolver.call([isValid = validate(bcrypted, encryptedStr.c_str())](facebook::jsi::Runtime &rt_2, facebook::jsi::Function &cb) -> void {
                                           cb.call(rt_2,
                                                   facebook::jsi::Value(rt_2, isValid));
                                         });
                                       } else {
                                         resolver.call([](facebook::jsi::Runtime &rt_2, facebook::jsi::Function &cb) -> void {
                                           cb.call(rt_2,
                                                   facebook::jsi::Value(rt_2, false));
                                         });
                                       }
                                     }).detach();

                                     return facebook::jsi::Value::undefined();
                                   }));
}

bool bcrypt_rn::compareSync(facebook::jsi::Runtime &rt,
                            facebook::jsi::Object password,
                            facebook::jsi::String encrypted) {
  auto passwordStr         = ::bcrypt_rn::RecognizedString(rt, password);
  std::string encryptedStr = encrypted.utf8(rt);
  bool isValid             = false;

  if(validateSalt(encryptedStr.c_str())) {
    char bcrypted[_PASSWORD_LEN];
    bcrypt(passwordStr.getData(), passwordStr.getLength(), encryptedStr.c_str(), bcrypted);
    isValid = validate(bcrypted, encryptedStr.c_str());
  }

  return isValid;
}

facebook::jsi::Value bcrypt_rn::genSalt(facebook::jsi::Runtime &rt,
                                       /// this value is already validated by JS
                                       /// >= 4
                                       double rounds,
                                       /// this minor string is guaranteed to be only
                                       /// either "a" or "b" char.
                                       /// it's guarded from the JS side.
                                       facebook::jsi::String minor) {
  auto promise = rt.global().getPropertyAsFunction(rt, "Promise");
  return promise.callAsConstructor(rt,
                                   facebook::jsi::Function::createFromHostFunction(rt,
                                                                                   facebook::jsi::PropNameID::forAscii(rt, "promiseArg"),
                                                                                   2,
                                                                                   [jsInvoker = this->jsInvoker_, rounds, minor = minor.utf8(rt).front()](facebook::jsi::Runtime &rt_1,
                                                                                                                                                  const facebook::jsi::Value &thisValue,
                                                                                                                                                  const facebook::jsi::Value *arguments,
																																				  size_t count) -> facebook::jsi::Value {
                                     std::thread([jsInvoker, resolver = AsyncCallback(rt_1, arguments[0].asObject(rt_1).asFunction(rt_1), jsInvoker), rounds, minor]() -> void {
                                       int roundsInt = std::lround(rounds);

                                       std::array<uint8_t, 16> seed{};
                                       arc4random_buf(seed.data(), seed.size());

                                       char salt[_SALT_LEN];
                                       bcrypt_gensalt(minor, roundsInt, seed.data(), salt);

                                       resolver.call([salt](facebook::jsi::Runtime &rt_2, facebook::jsi::Function &cb) -> void {
                                         cb.call(rt_2,
                                                 facebook::jsi::String::createFromAscii(rt_2, salt));
                                       });
                                     }).detach();

                                     return facebook::jsi::Value::undefined();
                                   }));
}

facebook::jsi::String bcrypt_rn::genSaltSync(facebook::jsi::Runtime &rt,
                                           /// this value is already validated by JS
                                           /// >= 4
                                           double rounds,
                                           /// this minor string is guaranteed to be only
                                           /// either 'a' or 'b' char.
                                           /// it's guarded from the JS side.
                                           facebook::jsi::String minor) {
  int roundsInt = std::lround(rounds);

  std::array<uint8_t, 16> seed{};
  arc4random_buf(seed.data(), seed.size());

  char salt[_SALT_LEN];
  bcrypt_gensalt(minor.utf8(rt).front(), roundsInt, seed.data(), salt);

  return facebook::jsi::String::createFromAscii(rt, salt);
}

double bcrypt_rn::getRounds(facebook::jsi::Runtime &rt,
                           facebook::jsi::String encrypted) {
  auto encryptedStr = encrypted.utf8(rt);
  uint32_t rounds;
  if(!(rounds = bcrypt_get_rounds(encryptedStr.c_str()))) {
    throw facebook::jsi::JSError(rt, "invalid hash provided");
  }
  return rounds;
}

facebook::jsi::Value bcrypt_rn::hash(facebook::jsi::Runtime &rt,
                                    facebook::jsi::Object password,
                                    facebook::jsi::Object saltOrRounds) {
  auto saltOrRoundsValue = saltOrRounds.getProperty(rt, "value");
  std::optional<std::string> salt;
  std::optional<int> rounds;

  if(saltOrRoundsValue.isString()) {
    salt.emplace(saltOrRoundsValue.asString(rt).utf8(rt));
  } else {
    rounds.emplace(std::lround(saltOrRoundsValue.asNumber()));
  }

  auto promise = rt.global().getPropertyAsFunction(rt, "Promise");
  return promise.callAsConstructor(rt,
                                   facebook::jsi::Function::createFromHostFunction(rt,
                                                                                   facebook::jsi::PropNameID::forAscii(rt, "promiseArg"),
                                                                                   2,
                                                                                   [jsInvoker = this->jsInvoker_,
                                                                                    passwordStr = ::bcrypt_rn::RecognizedString(rt, password).getString(),
                                                                                    salt,
                                                                                    rounds](facebook::jsi::Runtime &rt_1,
                                                                                            const facebook::jsi::Value &thisValue,
                                                                                            const facebook::jsi::Value *arguments,
                                                                                            size_t count) -> facebook::jsi::Value {
                                     std::thread([jsInvoker,
                                                  resolver = AsyncCallback(rt_1, arguments[0].asObject(rt_1).asFunction(rt_1), jsInvoker),
                                                  rejector = AsyncCallback(rt_1, arguments[1].asObject(rt_1).asFunction(rt_1), jsInvoker),
                                                  passwordStr,
                                                  salt,
                                                  rounds]() -> void {
                                       std::string saltySpitoon;

                                       if(rounds.has_value()) {
                                         int roundsInt = std::lround(rounds.value());

                                         std::array<uint8_t, 16> seed{};
                                         arc4random_buf(seed.data(), seed.size());

                                         char salty[_SALT_LEN];
                                         bcrypt_gensalt('b', roundsInt, seed.data(), salty);
                                         saltySpitoon = std::string(salty);
                                       } else {
                                         saltySpitoon = salt.value();
                                       }

                                       if(!validateSalt(saltySpitoon.c_str())) {
                                         rejector.call([](facebook::jsi::Runtime &rt_2, facebook::jsi::Function &cb) -> void {
                                           auto jsError = facebook::jsi::JSError(rt_2, "Invalid salt. Salt must be in the form of: $Vers$log2(NumRounds)$saltvalue");
                                           cb.call(rt_2, jsError.value());
                                         });
                                       } else {
                                         char bcrypted[_PASSWORD_LEN];
                                         bcrypt(passwordStr.c_str(), passwordStr.length(), saltySpitoon.c_str(), bcrypted);

                                         resolver.call([bcrypted](facebook::jsi::Runtime &rt_2, facebook::jsi::Function &cb) -> void {
                                           cb.call(rt_2,
                                                   facebook::jsi::String::createFromAscii(rt_2, bcrypted));
                                         });
                                       }
                                     }).detach();

                                     return facebook::jsi::Value::undefined();
                                   }));
}

facebook::jsi::String bcrypt_rn::hashSync(facebook::jsi::Runtime &rt,
                                         facebook::jsi::Object password,
                                         facebook::jsi::Object saltOrRounds) {
  auto saltOrRoundsValue = saltOrRounds.getProperty(rt, "value");
  std::string saltySpitoon;

  if(saltOrRoundsValue.isNumber()) {
    int roundsInt = std::lround(saltOrRoundsValue.asNumber());

    std::array<uint8_t, 16> seed{};
    arc4random_buf(seed.data(), seed.size());

    char salt[_SALT_LEN];
    bcrypt_gensalt('b', roundsInt, seed.data(), salt);
    saltySpitoon = std::string{salt};
  } else {
    saltySpitoon = saltOrRoundsValue.asString(rt).utf8(rt);
  }

  if(!validateSalt(saltySpitoon.c_str())) {
    throw facebook::jsi::JSError(rt, "Invalid salt. Salt must be in the form of: $Vers$log2(NumRounds)$saltvalue");
  }

  char bcrypted[_PASSWORD_LEN];
  auto passwordStr = ::bcrypt_rn::RecognizedString(rt, password);
  bcrypt(passwordStr.getData(), passwordStr.getLength(), saltySpitoon.c_str(), bcrypted);

  return facebook::jsi::String::createFromAscii(rt, bcrypted);
}

}