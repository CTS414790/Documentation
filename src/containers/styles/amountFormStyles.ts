import { StyleSheet } from "react-native";
import { isLargeIphone } from "./iPhoneScreens";
import {
  paymentMethodChargeOffText,
  textInputBG,
  paymentOtherInnerDivider,
} from "../../theme/BackgroundColor";
const isiPhoneLarge = isLargeIphone();

export default StyleSheet.create({
  AccordionStyle1: {
    borderRadius: 0,
    borderWidth: 0.5,
    borderColor: "transparent",
    top: "3%",
  },

  amountContainer: {
    flex: 1,
    marginHorizontal: 3,
    justifyContent: "space-between",
  },
  otherAmountText: {
    fontSize: isiPhoneLarge ? 14 : 14,
    textTransform: "uppercase",
    fontWeight: "700",
    fontFamily: "fontBrand.paymentAmtPay",
    fontStyle: "normal",
  },
  otherAmountValueText: {
    fontSize: isiPhoneLarge ? 18 : 15,
    textTransform: "uppercase",
    fontWeight: "700",
    fontFamily: "fontBrand.paymentAmtPay",
    fontStyle: "normal",
  },
  OptToText: {
    fontSize: isiPhoneLarge ? 14 : 12,
    textAlign: "left",
  },
  minimumPaymentView: {
    borderBottomColor: paymentOtherInnerDivider,
    borderBottomWidth: 0.6,
    height: 55,
    justifyContent: "center",
    marginHorizontal: 10,
  },
  touchableBoxView: {
    height: 55,
    marginTop: 5,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 10,
  },
});
