#pragma once

#include <string>
#include <jsi/jsi.h>

namespace bcrypt_rn {

class RecognizedString {

private:
  char *data;
  size_t length;

  bool valid = false;

  std::function<void (bool ascii, const void *pData, size_t num)> stringDataHandler = [this](bool ascii, const void *pData, size_t num) {
    if(ascii) {
      this->data = (char *)pData;
      this->length = num;
      this->valid = true;
    }
  };

#ifdef REACT_NATIVE_DEBUG
  void check(facebook::jsi::Runtime &rt) const;
#endif

public:
  RecognizedString(facebook::jsi::Runtime &rt,
                   const facebook::jsi::Value &value);

  RecognizedString(facebook::jsi::Runtime &rt,
                   const facebook::jsi::Object &object);

  // Check if the Value is recognized as string
  [[nodiscard]] bool isValid() const;

  std::string_view getStringView();

  std::string getString();

  static bool isValid(facebook::jsi::Runtime &rt,
                      const facebook::jsi::Value &value);

};

}
