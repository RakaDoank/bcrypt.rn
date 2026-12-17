#include "bcrypt_rn.h"
#include "recognized_string.h"

namespace facebook::react {

BcryptRN::BcryptRN(std::shared_ptr<CallInvoker> jsInvoker)
  : NativeBcryptRNCxxSpec(std::move(jsInvoker)) {}

facebook::jsi::Value BcryptRN::compare(facebook::jsi::Runtime &rt,
                                       facebook::jsi::Object password,
                                       facebook::jsi::String encrypted) {
  return {};
}

bool BcryptRN::compareSync(facebook::jsi::Runtime &rt,
                           facebook::jsi::Object password,
                           facebook::jsi::String encrypted) {
  return false;
}

facebook::jsi::Value BcryptRN::genSalt(facebook::jsi::Runtime &rt,
                                       double rounds,
                                       facebook::jsi::String minor) {
  return {};
}

facebook::jsi::String BcryptRN::genSaltSync(facebook::jsi::Runtime &rt,
                                           double rounds,
                                           facebook::jsi::String minor) {
  auto str = std::string{};
  return facebook::jsi::String::createFromAscii(rt, str);
}

facebook::jsi::Value BcryptRN::hash(facebook::jsi::Runtime &rt,
                                    facebook::jsi::Object password,
                                    facebook::jsi::Object saltOrRounds) {
  return {};
}

facebook::jsi::String BcryptRN::hashSync(facebook::jsi::Runtime &rt,
                                        facebook::jsi::Object password,
                                        facebook::jsi::Object saltOrRounds) {
  auto str = std::string{};
  return facebook::jsi::String::createFromAscii(rt, str);
}

double BcryptRN::getRounds(facebook::jsi::Runtime &rt,
                                         facebook::jsi::String encrypted) {
  return 0;
}

}