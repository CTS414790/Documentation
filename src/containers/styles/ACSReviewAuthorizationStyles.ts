/* eslint-disable prettier/prettier */
import { Dimensions, StyleSheet, Platform } from "react-native";
import { isLargeIphone } from "./iPhoneScreens";

const { height, width } = Dimensions.get("window");
const isiPhoneLarge = isLargeIphone();

export default StyleSheet.create({
  mainBody: {
    width: width - 25,
  },

  paymentPlusText: {
    fontSize: Platform.OS === "android" ? 14 : isiPhoneLarge ? 16 : 14,
    textAlign: "left",
    // opacity:0.8
  },
  DebitPayOffAuthorizeView: {
    fontSize: Platform.OS === "android" ? 26 : isiPhoneLarge ? 26 : 24,
    marginTop: 5,
  },

  ReviewPayText: {
    fontSize: Platform.OS === "android" ? 16 : isiPhoneLarge ? 16 : 14,
  },

  ReviewBalanceAmt: {
    fontSize: Platform.OS === "android" ? 18 : isiPhoneLarge ? 18 : 16,
  },

  ReviewPayOffTextTitle: {
    fontSize: Platform.OS === "android" ? 19 : isiPhoneLarge ? 19 : 17,
    textAlign: "right",
  },

  ReviewPayOffAmt: {
    fontSize: Platform.OS === "android" ? 20 : isiPhoneLarge ? 20 : 18,
    textAlign: "right",
  },

  reviewSubtitle:{
      fontSize: Platform.OS === "android" ? 14 : isiPhoneLarge ? 14 : 12,
  },

  boxViewHeight: {
    height: 45,
  },
  amountDateView: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: "2%",
  },

  CheckingAcctText: {
    fontSize: Platform.OS === "android" ? 16 : isiPhoneLarge ? 18 : 16,
    textTransform: "uppercase",
  },
  DebitDateView: {
    flexDirection: "row",
    marginRight: "2%",
    alignItems: "center",
  },
  ReviewPayFrom: {
    fontSize: Platform.OS === "android" ? 15 : isiPhoneLarge ? 15 : 13,
    height: 45,
    marginTop: 5,
  },

  outerViewStyle: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    marginTop: 8,
    marginRight: 20,
    gap: 20,
  },

  dateEditIcon: {
    height: height * 0.015,
    width: 25,
    resizeMode: "contain",
  },
});
