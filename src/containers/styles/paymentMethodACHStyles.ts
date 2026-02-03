/* eslint-disable prettier/prettier */
import { Dimensions, Platform, StyleSheet } from "react-native";
const { height, width } = Dimensions.get("window");
import { paymentMethodChargeOffInputBG } from "../../theme/BackgroundColor";
import { isLargeIphone } from "./iPhoneScreens";
const isiPhoneLarge = isLargeIphone();

export default StyleSheet.create({
  mainBody: {
    marginTop: 10,
    marginHorizontal: 10,
  },
  checkbox: {
    alignSelf: "center",
  },
  routeInputStyle: {
    backgroundColor: paymentMethodChargeOffInputBG,
    marginVertical: 10,
    height: height * 0.05,
    width: width * 0.34,
    fontSize: isiPhoneLarge ? 18 : 16,
    paddingLeft: 10,
    paddingBottom: Platform.OS === "android" ? 7 : isiPhoneLarge ? 0 : 0,
  },
  accountInputStyle: {
    backgroundColor: paymentMethodChargeOffInputBG,
    marginVertical: 10,
    height: height * 0.05,
    width: width * 0.46,
    fontSize: isiPhoneLarge ? 18 : 16,
    paddingLeft: 10,
    paddingBottom: Platform.OS === "android" ? 7 : isiPhoneLarge ? 0 : 0,
  },
  achMainView: {
    backgroundColor: "transparent",
    flexDirection: "column",
    justifyContent: "space-evenly",
    alignItems: "flex-start",
  },
  mainContainer: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  checkboxViewStyle: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    margin: 10,
  },
  routingView: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    margin: 10,
    gap: 20,
  },

  subHeadingTextStyle: {
    fontSize: isiPhoneLarge ? 14 : 12,
    fontFamily: "fontBrand.aCHCheckingAccountABARout",
    fontStyle: "normal",
    fontWeight: "700",
  },
  futurePaymentTextStyle: {
    fontSize: isiPhoneLarge ? 14 : 12,
    fontStyle: "normal",
    fontFamily: "fontBrand.futurePaymentAct",
  },

  textStyle: {
    fontSize: isiPhoneLarge ? 14 : 12,
    fontFamily: "fontBrand.paymentMethodAnotherAcc",
    fontStyle: "normal",
    fontWeight: "400",
  },
  underlineTextStyle: {
    fontSize: isiPhoneLarge ? 14 : 12,
    textDecorationLine: "underline",
    fontFamily: "fontBrand.paymentMethodAnotherAcc",
    fontStyle: "normal",
    fontWeight: "400",
    paddingLeft: 10,
  },
});
