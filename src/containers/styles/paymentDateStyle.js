/* eslint-disable prettier/prettier */
import { Dimensions, StyleSheet, Platform } from "react-native";
import { isIphoneX } from "./iPhoneStyles";

const isiPhoneLarge = isIphoneX();
const { height, width } = Dimensions.get("window");

export default StyleSheet.create({
  mainBody: {
    width: width - 25,
  },
  headingStyle: {
    flexDirection: "row",
    justifyContent: "flex-start",
    height: height * 0.05,
    alignItems: "center",
    paddingBottom: 5,
    top:"3%"
  },
  firstProgressBar: { color: "#000", fontWeight: "bold" },
  payDateMainView: {
    flexDirection: "row",
    height: Platform.OS === 'android' ? height / 20 : isiPhoneLarge ? height / 20 : height/18 ,
    width: width - 25,
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 15,
  },
  payFormStyle: { width: width * 0.3, paddingLeft: 8 },
  expandPaymentMethod: {
    flexDirection: "row",
    justifyContent: "flex-start",
    height: height * 0.05,
    alignItems: 'center',
    top: '5%'
  },
  secondProgressBar: {
    width: width * 0.1,
    justifyContent: "center",
    alignItems: "flex-start",
  },
  paymentMethodText: { justifyContent: "center", alignItems: "center" },
  methodLowerText: { justifyContent: "center", alignItems: "flex-start",marginBottom: -14 },
  lowerText: { width: width - 25, paddingTop: 20 },
  headingMethod: { paddingTop: 10, paddingBottom: 0 },
  selectPayFormView: {
    height: height / 5,
    width: width - 20,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    justifyContent: "flex-start",
  },
  inputStyle: {
    backgroundColor: "#162f22",
    height: height * 0.05,
    width: width - 105,
    fontSize: 16,
    opacity: 1,
    textAlign: "center",
    paddingBottom: Platform.OS === "ios" ? 0 : 9,
    borderBottomColor: "#a7a8a7",
    borderTopColor: "#a7a8a7",
    borderRightColor: "#a7a8a7",
    borderLeftColor: "#a7a8a7",

    borderBottomWidth: 0.2,
    borderRightWidth: 0.2,
    borderLeftWidth: 0.2,
    borderTopWidth: 0.2,
    color: '#dc953b'
  },
  topSection: {
    flexDirection: "row",
    height: height * 0.1,
    width: width - 25,
    justifyContent: "flex-end",
    alignItems: "center",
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
  btnView: {
    width: width - 25,
    height: height / 9,
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    paddingTop: 10,
  },
  imgView: {
    width: width * 0.6,
    height: height / 9,
    justifyContent: "center",
    alignItems: "center",
  },
});
