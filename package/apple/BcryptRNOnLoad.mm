#import <Foundation/Foundation.h>
#import <ReactCommon/CxxTurboModuleUtils.h>
#import "BcryptRN.h"

@interface BcryptRNOnLoad : NSObject
@end

@implementation BcryptRNOnLoad

+ (void)load {
  facebook::react::registerCxxModuleToGlobalModuleMap(std::string(facebook::react::BcryptRN::kModuleName),
                                                      [](std::shared_ptr<facebook::react::CallInvoker> jsInvoker) {
    return std::make_shared<facebook::react::BcryptRN>(jsInvoker);
  });
}

@end
