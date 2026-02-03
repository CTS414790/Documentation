/* eslint-disable prettier/prettier */
import { Dimensions, Platform, StyleSheet } from "react-native";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";
import Color from "../../theme/Color";
import { isIphoneX } from "./iPhoneStyles";
const isiPhoneLarge = isIphoneX();
const { height, width } = Dimensions.get("window");

export default StyleSheet.create({
  MainBoxStyle: {
    alignItems: "center",
  },
  networkBackImage: {
    flex: 1,
    resizeMode: "cover",
    justifyContent: "center",
    alignItems: "center",
  },
  circleLowerStyle: {
    fontStyle: "italic",
    fontSize: 20,
    marginBottom: 8,
    fontWeight: "bold",
  },
  circleCenterStyle: {
    fontStyle: "italic",
    marginTop: hp("0.25%"),
    marginRight: hp("0.4%"),
  },
  circleTopStyle: {
    fontStyle: "italic",
    marginTop: hp("1%"),
    marginBottom: hp("0.25%"),
    fontSize: 20,
    marginBottom: -2,
    textAlign: "center",
    fontWeight: "bold",
  },
  circleViewStyle: {
    marginTop:
      Platform.OS === "android"
        ? hp("4.6%")
        : isiPhoneLarge
          ? hp("0.8%")
          : hp("1%"),
    marginLeft: hp("5%"),
  },
  loanDetailsCenterStyle: {
    flexDirection: "row",
    position: "relative",
    justifyContent: "space-around",
  },
  CenterPrincipalTextStyle: {
    alignItems: "center",
  },
  CenterAmountTextStyle: {
    alignItems: "center",
  },
  loanInterest: {
    fontSize: 12,
    textAlign: "center",
    marginTop: hp("1%"),
  },
  loanCustomer: {
    fontSize: 15,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: hp("1.2%"),
  },
  loanCustomerService: {
    fontSize: 17,
    fontWeight: "bold",
    textAlign: "center",
  },
  repaymentMiddleTextStyle: {
    fontSize: Platform.OS === "android" ? 24 : isiPhoneLarge ? 24 : 22,
    fontWeight: "bold",
    marginLeft: wp("5%"),
    marginTop: Platform.OS === "android" ? hp("5%") : hp("1%"),
  },
  repaymentpaidOffTextStyle: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop:
      Platform.OS === "android"
        ? Dimensions.get("window").height < 684
          ? hp("15%")
          : hp("9%")
        : isiPhoneLarge
          ? hp("6%")
          : hp("5.5%"),
  },
  repaymentMiddleStyle: {
    fontSize: Platform.OS === "android" ? 24 : isiPhoneLarge ? 24 : 22,
    fontWeight: "bold",
    marginLeft: wp("5%"),
    marginBottom: hp("3%"),
  },
  BoxTextStyle: {
    color: Color.white,
    textAlign: "left",
    fontSize: 15,
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  BoxDataStyle: {
    marginTop: 1,
    marginLeft: 14,
    fontWeight: "bold",
    fontSize: 18,
    marginBottom:
      Platform.OS === "android"
        ? hp("0.7%")
        : isiPhoneLarge
          ? hp("0.4%")
          : hp("0.5%"),
  },
  BoxTextStyle: {
    color: Color.white,
    marginTop: 4,
    marginLeft: 14,
    fontWeight: "bold",
    fontSize: 15,
  },
});
