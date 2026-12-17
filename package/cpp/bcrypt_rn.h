#pragma once

#include <BcryptRNSpecsJSI.h>

namespace facebook::react {

class BcryptRN : public NativeBcryptRNCxxSpec<BcryptRN> {

public:
  BcryptRN(std::shared_ptr<CallInvoker> jsInvoker);

  facebook::jsi::Value compare(facebook::jsi::Runtime &rt,
                               facebook::jsi::Object password,
                               facebook::jsi::String encrypted);

  bool compareSync(facebook::jsi::Runtime &rt,
                                   facebook::jsi::Object password,
                                   facebook::jsi::String encrypted);

  facebook::jsi::Value genSalt(facebook::jsi::Runtime &rt,
                               double rounds,
                               facebook::jsi::String minor);

  facebook::jsi::String genSaltSync(facebook::jsi::Runtime &rt,
                                   double rounds,
                                   facebook::jsi::String minor);

  facebook::jsi::Value hash(facebook::jsi::Runtime &rt,
                            facebook::jsi::Object password,
                            facebook::jsi::Object saltOrRounds);

  facebook::jsi::String hashSync(facebook::jsi::Runtime &rt,
                                facebook::jsi::Object password,
                                facebook::jsi::Object saltOrRounds);

  double getRounds(facebook::jsi::Runtime &rt,
                   facebook::jsi::String encrypted);

};

}
