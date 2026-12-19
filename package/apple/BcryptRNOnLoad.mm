#import <Foundation/Foundation.h>
#import <ReactCommon/CxxTurboModuleUtils.h>
#import "bcrypt_rn.h"

@interface BcryptRNOnLoad : NSObject
@end

@implementation BcryptRNOnLoad

+ (void)load {
  facebook::react::registerCxxModuleToGlobalModuleMap(std::string(facebook::react::bcrypt_rn::kModuleName),
                                                      [](std::shared_ptr<facebook::react::CallInvoker> jsInvoker) {
    return std::make_shared<facebook::react::bcrypt_rn>(jsInvoker);
  });
}

@end
