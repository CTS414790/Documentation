/* eslint-disable prettier/prettier */
import { Dimensions, StyleSheet, Platform } from "react-native";
import { isLargeIphone } from "./iPhoneScreens";
const isiPhoneLarge = isLargeIphone();
const { height, width } = Dimensions.get("window");

export default StyleSheet.create({
  mainBody: {
    width: width - 25,
  },
  debitCardMainView: {
    width: "100%",
    justifyContent: "flex-start",
    alignItems: "flex-start",
  },
  mainContainer: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    paddingHorizontal: 20,
  },
  debitImg_style: {
    height:
      Platform.OS === "android"
        ? height * 0.2
        : isiPhoneLarge
        ? height * 0.22
        : height * 0.25,
    width: width * 0.85,
    marginBottom: 20,
    marginTop: 10,
  },
});
