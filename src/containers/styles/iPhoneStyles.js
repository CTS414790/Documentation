import {Dimensions, Platform} from 'react-native';

export function isIphoneX() {
  const dim = Dimensions.get('window');
  return (
    // This has to be iOS
    Platform.OS === 'ios' &&
    // Check either, iPhone X or XR
    (isIPhoneXSize(dim) ||
      isIPhoneXrSize(dim) ||
      isIPhone12Size(dim) ||
      isIPhoneXrProSize(dim) || isIPhone14proSize(dim) ||
      isIPhone14proMaxSize(dim))
  );
}

export function isIphone14pro() {
  const dim = Dimensions.get('window');

  return (
    // This has to be iOS
    Platform.OS === 'ios' &&
    // Check either, iPhone 14pro or 14 pro max
    (isIPhone14proSize(dim) ||
    isIPhone14proMaxSize(dim) || isIPhone14proSize(dim))
  );
}

export function isIPhoneXSize(dim) {
  return dim.height === 812 || dim.width === 812;
}

export function isIPhoneXrSize(dim) {
  return dim.height === 896 || dim.width === 896;
}
export function isIPhone12Size(dim) {
  return dim.height === 844 || dim.width === 844;
}
export function isIPhoneXrProSize(dim) {
  return dim.height === 926 || dim.width === 926;
}

export function isIPhone14proSize(dim) {
  return dim.height === 852 || dim.width === 852;
}

export function isIPhone14proMaxSize(dim) {
  return dim.height === 932 || dim.width === 932;
}

export function isIPhone14PlusSize(dim) {
  return dim.height === 926 || dim.width === 926;
}