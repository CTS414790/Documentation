/* eslint-disable prettier/prettier */
import { Dimensions, Platform, StyleSheet } from "react-native";
import { isLargeIphone } from "./iPhoneScreens";
const { height, width } = Dimensions.get("screen");
const isiPhoneLarge = isLargeIphone();

export default StyleSheet.create({
  divider: {
    width: width - 25,
    marginLeft: 0,
    marginTop: 1,
    paddingBottom: 2,
  },

  topSection: {
    height: height * 0.05,
  },

  innerContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 10,
  },
  dropDownImageStyle: {
    height: height * 0.013,
    width: width * 0.04,
    resizeMode: "contain",
    marginTop: Platform.OS === "android" ? 1 : 0,
  },
  dropDownTitleText: {
    fontFamily: "fontBrand.paymentMethodActiveData",
    fontWeight: "700",
    fontSize: isiPhoneLarge ? 18 : 16,
  },
});
