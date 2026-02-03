/* eslint-disable prettier/prettier */
import { Dimensions, StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import {
  paymentMethodChargeOffText,
  textInputBG,
  paymentOtherInnerDivider,
} from "../../theme/BackgroundColor";
import {
  IS_FAST_FUND,
  IS_HELP_FULL,
  IS_MAX_LEND,
  useAppTheme,
} from "../../utils/AppUtils";
import { Platform } from "react-native";
import { isLargeIphone } from "./iPhoneScreens";

export const usePaymentStyles = () => {
  const isiPhoneLarge = isLargeIphone();
  const { height, width } = Dimensions.get("window");

  const { colorTheme, fontBrand } = useAppTheme();
  const factorFontSize = (
    AndroidSize: number,
    iPhoneLargeSize: number,
    defaultSize: number
  ) => {
    return Platform.OS === "android"
      ? AndroidSize
      : isiPhoneLarge
      ? iPhoneLargeSize
      : defaultSize;
  };
  return StyleSheet.create({
    mainBody: {
      width: width - 25,
      marginBottom: "5%",
    },
    progressIconImage: {
      height: 35,
      width: 35,
      resizeMode: "contain",
      top: 10,
    },
    activeNum: {
      width: width * 0.08,
      height: height * 0.04,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 8,
    },
    headingStyle: {
      flexDirection: "row",
      justifyContent: "flex-start",
      alignItems: "center",
      paddingBottom: IS_FAST_FUND ? 10 : 18,
      top: "2%",
      // opacity:IS_HELP_FULL ? 1 : 0.5,
    },

    paymentAmount: {
      fontSize: factorFontSize(25, 25, 22),
      textTransform: "uppercase",
      lineHeight: 38,
      marginLeft: 4,
    },
    paymentAmtText: {
      fontSize: factorFontSize(20, 20, 18),
      textTransform: "uppercase",
    },
    firstProgressBar: { color: "#000", fontWeight: "bold" },
    secondProgressBar: {
      width: width * 0.1,
      justifyContent: "center",
      alignItems: "flex-start",
    },
    image: {
      width: "50%",
      height: 80,
      resizeMode: "contain",
      margin: 30,
    },
    center: { alignItems: "center" },
    backImage: {
      flex: 1,
      resizeMode: "cover",
      justifyContent: "center",
    },

    AccordionStyle1: {
      borderRadius: 0,
      borderWidth: 0.5,
      borderColor: "transparent",
      top: "3%",
    },
    AccordionStyle: {
      borderRadius: 0,
      borderWidth: 0.5,
      borderColor: "transparent",
      //top: "3%",
    },
    delinquencyAccordionStyle: {
      borderRadius: 0,
      borderWidth: 0.5,
      borderColor: "transparent",
      //top: "3%",
    },
    delinquencyAccordionStyle1: {
      borderRadius: 0,
      borderWidth: 0.5,
      borderColor: "transparent",
      top: "3%",
    },
    AccordionPayoffStyle: {
      borderRadius: 0,
      borderWidth: 0.5,
      borderColor: "transparent",
      top: "1%",
    },
    AccordionSummaryUnactive: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      fontSize: factorFontSize(26, 26, 24),
      height: factorFontSize(height / 20, height / 20, height / 18),
      borderBottomColor: "transparent",
      top: Platform.OS === "android" ? 0 : 0,
    },
    AccordionSummary: {
      fontSize: factorFontSize(26, 26, 24),
      height: 40,
      borderBottomWidth: 2,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: 10,
    },
    AccordionSummaryDetail: {
      fontSize: 26,
    },
    AccordionNextPayoff: {
      fontSize: 26,
      backgroundColor: "#19351e",
    },
    AccordionReset: {
      fontSize: 26,
      backgroundColor: "transparent",
    },
    headingStyleForChargeOff: {
      flexDirection: "row",
      justifyContent: "flex-start",
      alignItems: "center",
      top: "2%",
    },
    AccordionDetailTitle: {
      fontSize: factorFontSize(15, 15, 13),
      textTransform: "uppercase",
    },
    AccordionDetailValue: {
      fontSize: factorFontSize(18, 18, 16),
      alignItems: "center",
    },
    regularText: {
      fontSize: factorFontSize(18, 18, 15),
    },
    selectOption: {
      fontSize: factorFontSize(18, 18, 16),
    },
    payOffValue: {
      fontSize: factorFontSize(18, 18, 16),
      marginTop: -0.5,
    },
    payOffValueAmount: {
      fontSize: factorFontSize(20, 20, 18),
      marginTop: -0.5,
    },
    dueText: {
      fontSize: factorFontSize(15, 15, 13),
    },
    nextPayment: {
      fontSize: factorFontSize(17, 17, 15),
    },
    nextPaymentTitle: {
      fontSize: factorFontSize(18, 17, 15),
    },
    payment: {
      fontSize: factorFontSize(16, 16, 14),
    },
    paymentValue: {
      fontSize: factorFontSize(22, 22, 20),
    },
    toStepText: {
      fontSize: 8,
    },
    enterAmountText: {
      fontSize: factorFontSize(13, 13, 11),
      marginTop: -2,
    },
    nextPaymentAmt: {
      fontSize: factorFontSize(16, 15, 15),
    },
    nextPaymentAmtTitle: {
      fontSize: 13,
    },
    payOFFCurrentLoan: {
      fontSize: factorFontSize(18, 18, 16),
      marginTop: -4,
    },
    payOffLoanText: {
      fontSize: factorFontSize(16, 14, 13),
      marginTop: IS_HELP_FULL ? 4 : 2,
    },
    payOffLoanTextPay: {
      fontSize: factorFontSize(16, 16, 13),
      marginTop: 2,
    },
    totalAmount: {
      textTransform: "uppercase",
      fontSize: factorFontSize(14, 14, 12),
    },
    totalAmountValue: {
      textTransform: "uppercase",
      fontSize: factorFontSize(22, 22, 20),
    },
    OptToText: {
      fontSize: factorFontSize(13, 14, 12),
      textAlign: "left",
    },
    loanBalanceValue: {
      marginTop: -2,
      fontSize: IS_FAST_FUND ? 18 : 18,
    },
    loanBalanceValue2: {
      marginTop: IS_HELP_FULL ? 2 : -2,
      fontSize: IS_FAST_FUND ? 18 : 16,
    },
    loanBalanceValue1: {
      marginTop: 0,
      fontSize: 18,
    },
    estimatePayValue: {
      fontSize: factorFontSize(22, 22, 20),
      textTransform: "uppercase",
    },
    inputStyle: {
      height: 40,
      alignSelf: "flex-end",
      width: wp("20%"),
      textAlign: "center",
      fontSize: factorFontSize(18, 18, 16),
      top: factorFontSize(0, -2.5, 2),
    },
    debitInputStyle: {
      backgroundColor: textInputBG,
      top: factorFontSize(1, 0, 0),
      height: factorFontSize(45, 30, 30),
      alignSelf: "center",
      width:
        Platform.OS === "android"
          ? wp("24.5%")
          : isiPhoneLarge && height === 812
          ? wp("27%")
          : wp("24%"),
      alignItems: "center",
      color: paymentMethodChargeOffText,
      fontSize: factorFontSize(18, 18, 16),
    },
    inputStyle1: {
      backgroundColor: textInputBG,
      top: factorFontSize(1, 0, 0),
      height: factorFontSize(45, 30, 30),
      alignSelf: "center",
      width: wp("24.5%"),
      alignItems: "center",
      color: paymentMethodChargeOffText,
      fontSize: factorFontSize(18, 18, 16),
    },
    paymentPlusHeader: {
      fontSize: 18,
    },
    alignCenter: {
      flex: 1,
      alignItems: "center",
    },
    paymentPlusHeaderAmount: {
      fontSize: factorFontSize(22, 22, 20),
      right: 4,
    },
    ReviewPayFrom: {
      fontSize: factorFontSize(15, 15, 13),
      backgroundColor: "#19351e",
      height: 45,
      marginTop: 5,
    },
    ReviewPayText: {
      fontSize: factorFontSize(15, 15, 13),
    },
    CheckingAcctText: {
      fontSize: factorFontSize(18, 18, 16),
    },
    AuthorizeView: {
      fontSize: factorFontSize(26, 26, 24),
      backgroundColor: "#19351e",
      marginTop: 5,
    },
    ReviewBalanceText: {
      fontSize: factorFontSize(13, 13, 11),
      textTransform: "uppercase",
    },
    ReviewBalanceAmt: {
      fontSize: factorFontSize(18, 18, 16),
    },

    ReviewPayOffText: {
      fontSize: factorFontSize(18, 18, 16),
      textTransform: "uppercase",
    },
    ReviewPayOffAmt: {
      fontSize: factorFontSize(22, 22, 20),
    },
    schedulePayment: {
      fontSize: factorFontSize(13, 13, 11),
      fontWeight: "600",
    },
    payOffDropIcon: {
      height: height * 0.014,
      width: 20,
      resizeMode: "contain",
    },
    payOffContinueImage: {
      height: height * 0.06,
      width: width * 0.59,
    },
    minimumPaymentView: {
      borderBottomColor: paymentOtherInnerDivider,
      borderBottomWidth: 0.6,
      height: 55,
    },
    touchableBoxView: {
      height: 55,
    },
    minimumPayDropIcon: {
      height: height * 0.015,
      width: IS_HELP_FULL ? 20 : 25,
      resizeMode: "contain",
      alignSelf: "center",
    },
    minimumPayContImage: {
      height: height * 0.06,
      width: width * 0.55,
    },
    redXImage: {
      height: 24,
      width: 18,
      margin: 5,
    },
    schedulePaymentTextInputView: {
      flexDirection: "row",
      borderColor: IS_MAX_LEND ? "#ffffff" : "",
      borderWidth: IS_MAX_LEND ? 0.5 : 0,
      height: 50,
      marginLeft: 10,
      alignItems: "center",
      backgroundColor: textInputBG,
    },
    plusGreenImage: {
      height: IS_MAX_LEND ? 33 : 15,
      width: IS_MAX_LEND ? 28 : 25,
      resizeMode: "contain",
      top: IS_MAX_LEND
        ? factorFontSize(-1.5, -2, -2)
        : factorFontSize(-1, 0, 0),
      left: 1,
      right: 5,
    },
    textInputPaymentView: {
      alignItems: "center",
      flexDirection: "row",
      height: 40,
      right: 5,
      textAlign: "center",
    },
    headView: {
      alignItems: "center",
      justifyContent: "center",
    },
    paymentPlusText: {
      fontSize: 13,
    },
    flexAlignView: {
      flexDirection: "row",
    },
    dropdownIconImage: {
      height: height * 0.014,
      width: 28,
      resizeMode: "contain",
      marginTop:
        Platform.OS === "android"
          ? hp("0.7%")
          : isiPhoneLarge
          ? hp("0.8%")
          : hp("1.2%"),
      right: 10,
      alignSelf: "center",
    },
    selctOptionarrow: {
      height: height * 0.015,
      width: 20,
      resizeMode: "contain",
    },
    selctOptionarrowView: {
      top: Platform.OS === "android" ? "0.5%" : 0,
      right: 15,
    },
    minimumPayText: {
      fontSize: 12,
    },
    actionButtonsContainer: {
      flexDirection: "column",
      justifyContent: "space-evenly",
      alignItems: "center",
      height: height * 0.13,
      width: width * 0.93,
    },
    cancelButtonText: {
      fontSize: 15,
      fontFamily: fontBrand.paymentAmtCancel,
      fontStyle: "normal",
      fontWeight: "700",
      color: colorTheme.delinquencyMinPaymentCancel,
      textDecorationLine: "underline",
      textDecorationColor: colorTheme.delinquencyMinPaymentCancel,
      marginTop: 3,
    },
    moreLessText: {
      color: colorTheme.achPaymentAmountTitle,
      fontStyle: "normal",
      textDecorationLine: "underline",
      textDecorationColor: colorTheme.achPaymentAmountTitle,
    },
    payoffLoanText: {
      marginHorizontal: 2,
      marginTop: factorFontSize(0, 1, 1),
      fontFamily: fontBrand.paymentAmtPay,
      fontStyle: "normal",
      fontWeight: "700",
      textTransform: "uppercase",
      color: colorTheme.paymentAmountChargeOffPayOfLoan,
    },
    payoffValueText: {
      fontFamily: fontBrand.paymentAmtPayValue,
      fontStyle: "normal",
      marginHorizontal: 3,
      fontWeight: "700",
      textTransform: "uppercase",
      color: colorTheme.paymentAmountChargeOffCurrentAndEstimateTitleOrange,
    },
    payoffDetailsContainer: {
      borderColor: "transparent",
      borderWidth: 1,
    },
    payoffDetailLabel: {
      color: colorTheme.paymentAmountChargeOffCurrentAndEstimateTitle,
      fontFamily: fontBrand.paymentAmountCurrentLoanTitle,
      fontStyle: "normal",
      fontWeight: "400",
      marginBottom: 0,
    },
    payoffDetailValue: {
      color: colorTheme.paymentAmountChargeOffCurrentAndEstimateTitle,
      fontFamily: fontBrand.paymentAmountCurrentLoanTitleData,
      fontStyle: "normal",
      fontWeight: "400",
    },
    feeSavingsText: {
      color: colorTheme.paymentChargeOffFeeSavings,
      fontFamily: fontBrand.paymentAmountFeeTitle,
      fontStyle: "normal",
      fontWeight: "500",
    },
    feeSavingsValue: {
      color: colorTheme.paymentChargeOffFeeSavings,
      fontFamily: fontBrand.paymentAmountFeeData,
      fontStyle: "normal",
      fontWeight: "400",
    },
    estimatedPayLabel: {
      color: colorTheme.paymentAmountChargeOffCurrentAndEstimateTitle,
      fontFamily: fontBrand.paymentAmountEstimatedPay,
      fontStyle: "normal",
      fontWeight: "700",
      alignSelf: "flex-start",
      marginBottom: 4,
      paddingTop: 1,
    },
    estimatedPayValue: {
      color: colorTheme.paymentAmountChargeOffCurrentAndEstimateTitle,
      fontFamily: fontBrand.paymentAmountEstimatedPayData,
      fontStyle: "normal",
      fontWeight: "700",
      marginBottom: 4,
    },
    minimumPayDropIconContainer: {
      height: height * 0.04,
      alignItems: "center",
      justifyContent: "center",
      marginTop:
        Platform.OS === "android"
          ? 3
          : height === 852 || height === 932
          ? 5
          : 3,
    },

    dropdownIconContainer: {
      height: height * 0.04,
      alignItems: "center",
      justifyContent: "center",
      marginTop: factorFontSize(3, 0, 0),
    },
    accordionResetContainer: {
      fontSize: 26,
      backgroundColor: "transparent",
    },
    paymentTitle: {
      fontSize: 18,
      color: colorTheme.paymentTypeOtherAmnPay,
      fontFamily: fontBrand.paymentpay,
      fontStyle: "normal",
      fontWeight: "600",
    },
    minimumPayTextStyle: {
      fontSize: 12,
      color: colorTheme.paymentTypeOtherAmnPay,
      fontFamily: fontBrand.paymentMinimumPay,
      fontStyle: "normal",
      fontWeight: "700",
      alignSelf: "center",
    },
    minimumPayValue: {
      fontSize: 12,
      color: colorTheme.paymentTypeOtherAmnPay,
      fontFamily: fontBrand.paymentMinimumPay,
      fontStyle: "normal",
      fontWeight: "700",
      textTransform: "lowercase",
      alignSelf: "flex-start",
    },

    amountInputContainer: {
      flexDirection: "row",
      alignItems: "center",
    },
    dollarSign: {
      color: colorTheme.paymentTypeChargeOffDoller,
      fontFamily: fontBrand.paymentInputValue,
      fontStyle: "normal",
      fontWeight: "700",
      alignSelf: "center",
      marginTop: 0,
    },
    payoffHeaderText: {
      fontWeight: "400",
      fontFamily: fontBrand.payOffLoanExpandText,
      fontStyle: "normal",
      color: colorTheme.paymentTypeExpandText1,
      fontSize: factorFontSize(14, 14, 12),
      textAlign: "left",
    },
    lessText: {
      color: colorTheme.paymentTypeExpandText1,
      fontStyle: "normal",
      textDecorationLine: "underline",
      textDecorationColor: colorTheme.paymentTypeExpandText1,
    },
    payoffSummaryHeader: {
      fontSize: factorFontSize(26, 26, 24),
      height: 38,
      borderBottomWidth: 2,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      backgroundColor: colorTheme.paymentTypeNextModalBG,
      borderBottomColor: colorTheme.paymentChargeOffSelectBottomBorder,
    },
    payoffTitle: {
      fontSize: factorFontSize(17, 17, 15),
      marginHorizontal: 2,
      marginTop: factorFontSize(0, 2, 2),
      fontFamily: fontBrand.payOffLoan,
      fontStyle: "normal",
      fontWeight: "700",
      textTransform: "uppercase",
      color: colorTheme.paymentAmountChargeOffPayOfLoan,
    },
    payoffAmount: {
      fontSize: factorFontSize(18, 18, 16),
      marginTop: -0.5,
      fontFamily: fontBrand.payOffLoanAmt,
      fontStyle: "normal",
      marginHorizontal: 3,
      fontWeight: "700",
      textTransform: "uppercase",
      color: colorTheme.paymentAmountChargeOffCurrentAndEstimateTitleOrange,
    },
    payoffDropdownIcon: {
      marginTop: Platform.OS === "android" ? 1.5 : height === 932 ? 0.5 : 1,
      marginRight: 2,
    },
    currentLoanText: {
      fontSize: 13,
      color: colorTheme.paymentAmountChargeOffCurrentAndEstimateTitle,
      fontFamily: fontBrand.paymentAmountCurrentLoanTitle,
      fontStyle: "normal",
      fontWeight: "500",
      marginBottom: 0,
    },
    currentLoanValue: {
      marginTop: 0,
      fontSize: 18,
      color: colorTheme.paymentAmountChargeOffCurrentAndEstimateTitle,
      fontFamily: fontBrand.paymentAmountCurrentLoanTitleData,
      fontStyle: "normal",
      fontWeight: "400",
    },
    payoffDivider: {
      marginTop: 2,
      height: factorFontSize(height * 0.0015, 0.6, 0.6),
      marginHorizontal: factorFontSize(0, 2, 2),
      width: "95%",
      alignSelf: "center",
      backgroundColor: colorTheme.dividerColor,
    },
    estimatedPayText: {
      fontSize: factorFontSize(16, 15, 15),
      color: colorTheme.paymentAmountChargeOffCurrentAndEstimateTitle,
      fontFamily: fontBrand.paymentAmountEstimatedPay,
      fontStyle: "normal",
      fontWeight: "700",
      alignSelf: "flex-start",
      marginBottom: 4,
      paddingTop: 1,
    },
    buttonContainer: {
      flexDirection: "column",
      justifyContent: "space-evenly",
      alignItems: "center",
      height: height * 0.13,
      width: width * 0.93,
    },
    cancelText: {
      fontSize: 15,
      fontFamily: fontBrand.paymentAmtCancel,
      fontStyle: "normal",
      fontWeight: "700",
      color: colorTheme.paymentMethodCancel,
      textDecorationLine: "underline",
      textDecorationColor: colorTheme.paymentMethodCancel,
    },
    formattedPaymentValue: {
      textTransform: "uppercase",
      fontSize: factorFontSize(22, 22, 20),
      color: colorTheme.paymentChargeOffMultiPaymentData,
      fontFamily: fontBrand.paymentNumberAmt,
      fontStyle: "normal",
      fontWeight: "700",
    },
    divider: {
      alignSelf: "center",
      backgroundColor: colorTheme.dividerColor,
      height: height * 0.001,
      marginVertical: 2,
      width: width - 35,
    },
    totalPayText: {
      fontSize: 18,
      marginTop: factorFontSize(0.4, 1, 1),
      color: colorTheme.paymentTypeOtherAmnPay,
      fontFamily: fontBrand.paymentTotalPay,
      fontStyle: "normal",
      fontWeight: "700",
    },
    totalPaymentValue: {
      textTransform: "uppercase",
      fontSize: factorFontSize(22, 22, 20),
      color: colorTheme.paymentTypeOtherAmnPay,
      fontFamily: fontBrand.paymentTotalPayAmt,
      fontStyle: "normal",
      fontWeight: "700",
    },
    schedulePaymentContainer: {
      marginLeft: "0%",
      marginTop: 15,
      marginBottom: factorFontSize(0, 0, 7),
    },
    schedulePaymentText: {
      fontSize: factorFontSize(14, 14, 12),
      fontWeight: "600",
      fontFamily: fontBrand.paymentAmtSchAnoPay,
      fontStyle: "normal",
      color: colorTheme.paymentChargeOffScheduleText,
      textDecorationLine: "underline",
      textDecorationColor: colorTheme.paymentChargeOffScheduleText,
      textTransform: "uppercase",
    },
    cancelButton: {
      fontSize: 15,
      fontFamily: fontBrand.paymentAmtCancel,
      fontStyle: "normal",
      fontWeight: "700",
      color: colorTheme.paymentMethodCancel,
      textDecorationLine: "underline",
      textDecorationColor: colorTheme.paymentMethodCancel,
    },

    PaymentStyle: {
      fontSize: factorFontSize(16, 15, 15),
      color: colorTheme.paymentMethodInactiveBoxText,
      fontFamily: fontBrand.paymentNumber,
      fontStyle: "normal",
      fontWeight: "700",
    },
    PaymentValStyle: {
      fontSize: factorFontSize(22, 22, 20),
      textTransform: "uppercase",
      color: colorTheme.paymentMethodInactiveBoxText,
      fontFamily: fontBrand.paymentNumber,
      fontStyle: "normal",
      fontWeight: "700",
    },
  });
};
