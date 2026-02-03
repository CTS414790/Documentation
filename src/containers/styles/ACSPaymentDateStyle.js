/* eslint-disable prettier/prettier */
import { Dimensions, Platform, StyleSheet } from "react-native";
import { isIphoneX } from "./iPhoneStyles";
const isiPhoneLarge = isIphoneX();
const { height, width } = Dimensions.get("window");

export default StyleSheet.create({
  mainBody: {
    width: width - 25,
    marginTop: Platform.OS === "android" ? -2 : 8,
  },
  headingStyle: {
    flexDirection: "row",
    justifyContent: "flex-start",
    height: height * 0.05,
    alignItems: "center",
    paddingBottom: 8,
  },
  firstProgressBar: { color: "#000", fontWeight: "bold" },
  payDateMainView: {
    flexDirection: "row",
    height: height / 18,
    width: width - 25,
    justifyContent: "space-between",
    alignItems: "center",
  },
  inactivePayDateMainView: {
    flexDirection: "row",
    height:
      Platform.OS === "android"
        ? height / 20
        : isiPhoneLarge
        ? height / 22
        : height / 18,
    width: width - 25,
    justifyContent: "space-between",
    alignItems: "center",
  },
  payFormStyle: { paddingLeft: 8 },
  expandPaymentMethod: {
    flexDirection: "row",
    justifyContent: "flex-start",
    height: height * 0.05,
    alignItems: "center",
  },
  secondProgressBar: {
    width: width * 0.1,
    justifyContent: "center",
    alignItems: "flex-start",
  },
  paymentMethodText: { justifyContent: "center", alignItems: "center" },
  methodLowerText: { justifyContent: "center", alignItems: "flex-start" },
  lowerText: { width: width - 25, paddingTop: 6 },
  headingMethod: { paddingTop: 10, paddingBottom: 10 },
  selectPayFormView: {
    height: height / 4.5,
    width: width - 25,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    justifyContent: "flex-start",
    marginTop: 0,
  },
  dateMultiView: {
    width: width - 25,
    alignItems: "center",
    backgroundColor: "transparent",
    flexDirection: "column",
    justifyContent: "space-evenly",
  },
  inputStyle: {
    backgroundColor: "#162f22",
    height: height * 0.05,
    width: width - 105,
    fontSize: 16,
    opacity: 1,
    textAlign: "center",
    paddingBottom: Platform.OS === "ios" ? 0 : 7,

    borderBottomColor: "#a7a8a7",
    borderTopColor: "#a7a8a7",
    borderRightColor: "#a7a8a7",
    borderLeftColor: "#a7a8a7",

    borderBottomWidth: 0.2,
    borderRightWidth: 0.2,
    borderLeftWidth: 0.2,
    borderTopWidth: 0.2,
    color: "#dc953b",
  },
  topSection: {
    flexDirection: "row",
    height: height * 0.1,
    width: width - 25,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  dateMultiView__block: {
    flexDirection: "column",
    height: height * 0.12,
    width: width - 25,
    justifyContent: "center",
    alignItems: "flex-end",
  },
  payformBody: {
    width: width * 0.32,
    height: height * 0.05,
    justifyContent: "center",
    alignItems: "center",
  },
  divider: {
    width: width - 25,
    marginLeft: 0,
    height: "1%",
    backgroundColor: "#f89c00",
  },
  multiDateDivider: {
    width: width - 25,
    marginLeft: 0,
    height: "0.1%",
    opacity: 0.5,
  },
  btnView: {
    width: width - 25,
    height: height / 9,
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    paddingTop: 10,
    paddingBottom: 10,
  },
  imgView: {
    width: width * 0.6,
    height: height / 9,
    justifyContent: "center",
    alignItems: "center",
  },
  payment1View: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    width: width * 0.6,
    height: height * 0.06,
  },
  calenderMainViewStyle: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  calender2MainView: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 20,
  },
  viewStyle: {
    justifyContent: "center",
    alignItems: "center",
  },
  imageStyle: {
    height: height * 0.06,
    width: width * 0.55,
  },
  calenderImagestyle: {
    height: 28,
    width: 26,
  },
});
