#include "recognized_string.h"

namespace bcrypt_rn {

RecognizedString::RecognizedString(facebook::jsi::Runtime &rt,
                                   const facebook::jsi::Value &value) {
  if(value.isString()) {
    value.asString(rt).getStringData(rt, this->stringDataHandler);
  } else if(value.isObject()) {
    auto obj = value.asObject(rt);
    if(obj.isArrayBuffer(rt)) {
      auto arrayBuffer = obj.getArrayBuffer(rt);
      this->data = reinterpret_cast<char *>(arrayBuffer.data(rt));
      this->length = arrayBuffer.size(rt);
      this->valid = true;
    }
  }

#ifdef REACT_NATIVE_DEBUG
  this->check(rt);
#endif
}

RecognizedString::RecognizedString(facebook::jsi::Runtime &rt,
                                   const facebook::jsi::Object &customObject) {
  if(customObject.isArrayBuffer(rt)) {
    auto arrayBuffer = customObject.getArrayBuffer(rt);
    this->data = reinterpret_cast<char *>(arrayBuffer.data(rt));
    this->length = arrayBuffer.size(rt);
    this->valid = true;
  } else {
    auto value = customObject.getProperty(rt, "value");
    if(value.isString()) {
      value.asString(rt).getStringData(rt, this->stringDataHandler);
    }
  }

#ifdef REACT_NATIVE_DEBUG
  this->check(rt);
#endif
}

#ifdef REACT_NATIVE_DEBUG
void RecognizedString::check(facebook::jsi::Runtime &rt) const {
  if(!this->valid) {
    throw facebook::jsi::JSError(rt, "The value is not known by RecognizedString which only recognizes string and ArrayBuffer");
  }
}
#endif

[[nodiscard]] bool RecognizedString::isValid() const {
  return this->valid;
}

std::string_view RecognizedString::getStringView() {
  return {this->data, this->length};
}

std::string RecognizedString::getString() {
  return {this->data, this->length};
}

char *RecognizedString::getData() {
  return this->data;
}

size_t RecognizedString::getLength() const {
  return this->length;
}

bool RecognizedString::isValid(facebook::jsi::Runtime &rt, const facebook::jsi::Value &value) {
  return value.isString() || (value.isObject() && value.asObject(rt).isArrayBuffer(rt));
}

}