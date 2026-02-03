/* eslint-disable prettier/prettier */
import { Dimensions, Platform, StyleSheet } from "react-native";
import { isLargeIphone } from "./iPhoneScreens";
import { IS_LEVEL_UP } from "../../utils/AppUtils";

const { height, width } = Dimensions.get("window");
const isiPhoneLarge = isLargeIphone();

export default StyleSheet.create({
  mainBody: {
    width: width - 25,
  },
  payFormMainView: {
    flexDirection: "row",
    height: height / 18,
    width: width - 25,
    justifyContent: "space-between",
    alignItems: "center",
  },
  payFormStyle: {
    paddingLeft: 7,
    height: height / 18,
    justifyContent: "center",
    alignItems: "flex-start",
  },
  inactiveMethodTypeStyle: {
    height: height / 18,
    justifyContent: "center",
    alignItems: "center",
  },
  divider: {
    width: width - 25,
    marginLeft: 0,
    height: "1%",
    marginTop: 1,
    paddingBottom: 2,
  },
  secondDivider: {
    width: width - 27,
    marginLeft: -6,
    paddingLeft: 20,
    height: "1%",
    opacity: 0.5,
  },
  expandPaymentMethod: {
    flexDirection: "row",
    justifyContent: "flex-start",
    height: height * 0.05,
    alignItems: "center",
  },
  methodLowerText: {
    justifyContent: "center",
    alignItems: "flex-start",
    width: width - 25,
    paddingTop: 6,
  },
  lowerText: { width: width - 25, paddingTop: 6 },

  summaryTextStyle: {
    fontSize: 16,
    fontFamily: "fontBrand.paymentMethodInactiveData",
    fontStyle: "normal",
    fontWeight: "500",
    opacity: IS_LEVEL_UP ? 0.5 : 1,
  },
  topSection: {
    marginTop: 15,
    height: height * 0.05,
  },

  innerContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 10,
  },
  payformBody: {
    justifyContent: "center",
    alignItems: "flex-start",
    paddingLeft: 6,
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
  dropDownOptionTextStyle: {
    fontFamily: "fontBrand.paymentMethodActiveTitle",
    fontWeight: "700",
    marginLeft: 10,
    fontSize: isiPhoneLarge ? 16 : 14,
    textTransform: "uppercase",
  },
  textStyle: {
    fontSize: isiPhoneLarge ? 14 : 12,
    fontFamily: "fontBrand.paymentAmountExpandText",
    fontStyle: "normal",
  },
  underlineTextStyle: {
    fontStyle: "normal",
    textDecorationLine: "underline",
    fontSize: isiPhoneLarge ? 14 : 12,
    fontFamily: "fontBrand.paymentAmountExpandText",
    textDecorationColor: "colorTheme.paymentTypeMoreText",
  },
  selectExpandView: {
    height:
      Platform.OS === "android"
        ? height * 0.13
        : isiPhoneLarge
        ? height * 0.11
        : height * 0.13,
    flexDirection: "column",
    justifyContent: "space-evenly",
    alignItems: "flex-start",
    paddingLeft: 6,
  },
});
