import React from "react";
import { Platform, StyleSheet, Text, TextProps, TextStyle } from "react-native";
import { getManufacturerSync } from "react-native-device-info";

const getAndroidFontFix = (): TextStyle | undefined => {
  if (Platform.OS !== "android") return;

  const manufacturer = getManufacturerSync();

  switch (manufacturer) {
    case "OnePlus":
      return { fontFamily: "Roboto" };

    // Add other manufacturer-specific cases if needed
    default:
      return;
  }
};

const fontFixStyle = StyleSheet.create({
  text: getAndroidFontFix() || {},
});

//TODO: Need to replace the Text with FixedText if the OnePlus still has font issues.
export const FixedText: React.FC<TextProps> = ({ style, ...props }) => {
  return <Text {...props} style={[fontFixStyle.text, style]} />;
};
