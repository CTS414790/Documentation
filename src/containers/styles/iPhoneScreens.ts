import { Dimensions, Platform } from "react-native";

function getScreenHeight() {
  const dim = Dimensions.get("window");
  return Math.max(dim.height, dim.width); // handle rotation
}

export function isIphoneWithNotch() {
  if (Platform.OS !== "ios") return false;

  const height = getScreenHeight();

  // All iPhones with notches start from height >= 812
  return height >= 812;
}

export function isSmallIphone() {
  if (Platform.OS !== "ios") return false;
  return getScreenHeight() < 812; // SE, 7, 8
}

export function isLargeIphone() {
  if (Platform.OS !== "ios") return false;
  const height = getScreenHeight();
  // Treat 926+ (Pro Max, Plus, newer large phones) as "large"
  return height >= 926;
}
