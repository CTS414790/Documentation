/* eslint-disable prettier/prettier */
import { Dimensions, Platform, StyleSheet } from "react-native";
import { isLargeIphone } from "./iPhoneScreens";
import { IS_LEVEL_UP } from "../../utils/AppUtils";

const { height, width } = Dimensions.get("window");
const isiPhoneLarge = isLargeIphone();

export default StyleSheet.create({
  mainBody: {
    alignItems: "flex-start",
    justifyContent: "flex-start",
    marginHorizontal: 15,
  },
  headingStyle: {
    flexDirection: "row",
    justifyContent: "flex-start",
    height: height * 0.06,
    alignItems: "center",
    paddingBottom: 0,
    marginTop: 4,
  },
  firstProgressBar: { color: "#000", fontWeight: "normal" },
  payFormMainView: {
    flexDirection: "row",
    height:
      Platform.OS === "android"
        ? height / 21
        : isiPhoneLarge
        ? height / 21
        : height / 18,
    width: width - 25,
    justifyContent: "flex-start",
    alignItems: "center",
    opacity: IS_LEVEL_UP ? 1 : 1,
  },
  payFormStyle: { width: width * 0.29, paddingLeft: 8 },
  expandPaymentMethod: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
  },
  secondProgressBar: {
    width: width * 0.1,
    justifyContent: "center",
    alignItems: "flex-start",
  },
  paymentMethodText: { justifyContent: "center", alignItems: "center" },
  methodLowerText: {
    justifyContent: "center",
    alignItems: "flex-start",
    paddingTop: 10,
    paddingBottom: 10,
  },
  lowerText: { width: width - 25, paddingTop: 6 },
  headingMethod: { paddingTop: 10, paddingBottom: 10 },
  selectPayFormView: {
    height: height / 6,
    alignItems: "center",
    flexDirection: "column",
    justifyContent: "flex-start",
  },
  topSection: {
    flexDirection: "row",
    height: height * 0.05,
    width: width - 25,
    justifyContent: "flex-start",
    alignItems: "center",
  },
  payformBody: {
    width: width * 0.3,
    height: height * 0.05,
    justifyContent: "center",
    alignItems: "center",
  },
  methodCancelBtn: {
    fontSize: isiPhoneLarge ? 18 : 16,
    textDecorationLine: "underline",
    textAlign: "center",
    paddingBottom: Platform.OS === "android" ? 20 : isiPhoneLarge ? 20 : 15,
    fontWeight: "bold",
  },
  divider: {
    width: width - 25,
    marginLeft: 0,
    height: "1%",
    backgroundColor: "#f89c00",
  },
  btnView: {
    width: width - 25,
    height: height / 7,
    marginTop: 15,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  imgView: {
    width: width * 0.85,
    height: height / 12,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  numericViewStyle: {
    width: width * 0.08,
    height: height * 0.04,
    alignItems: "center",
    justifyContent: "center",
  },
  numericText: {
    fontWeight: "700",
    fontSize: isiPhoneLarge ? 22 : 20,
  },
  numericImage: {
    justifyContent: "center",
    paddingLeft: 6,
    height: isiPhoneLarge ? 35 : 30,
    width: isiPhoneLarge ? 35 : 30,
  },
  paymentMethodTitle: {
    fontSize: Platform.OS === "android" ? 22 : isiPhoneLarge ? 22 : 20,
    marginLeft: 10,
    fontFamily: "fontBrand.paymentMethodActiveTitle",
    fontStyle: "normal",
    fontWeight: "700",
  },
  textStyle: {
    fontSize: isiPhoneLarge ? 13 : 12,
    fontStyle: "normal",
    fontFamily: "fontBrand.paymentMethodCall",
    fontWeight: "400",
  },
  inActivePaymentText: {
    fontSize: isiPhoneLarge ? 18 : 16,
    fontFamily: "fontBrand.paymentMethodInactiveData",
    fontStyle: "normal",
    fontWeight: "400",
    paddingLeft: 10,
    opacity: IS_LEVEL_UP ? 0.5 : 1,
  },

  activePaymentText: {
    fontFamily: "fontBrand.paymentMethodActiveData",
    fontStyle: "normal",
    fontWeight: "400",
    fontSize: isiPhoneLarge ? 18 : 16,
    paddingLeft: 10,
  },
});
