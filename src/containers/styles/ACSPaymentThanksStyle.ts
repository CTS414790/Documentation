/* eslint-disable prettier/prettier */
import { Dimensions, StyleSheet, Platform } from "react-native";
import { isLargeIphone } from "./iPhoneScreens";
import { IS_FAST_FUND, IS_HELP_FULL } from "../../utils/AppUtils";

const { height, width } = Dimensions.get("window");
const isiPhoneLarge = isLargeIphone();

export const createPaymentThanksStyles = (theme: any) =>
  StyleSheet.create({
    mainViewStyle: {
      alignItems: "center",
    },

    topHeadingText: {
      marginTop: 50,
      fontSize: isiPhoneLarge ? 24 : 22,
      color: IS_FAST_FUND ? "#1F4F5E" : IS_HELP_FULL ? "#004262" : "#fff",
      justifyContent: "center",
      alignItems: "center",
      fontStyle: "normal",
      fontWeight: "bold",
    },
    nextHeadingText: {
      marginTop: 10,
      fontSize: isiPhoneLarge ? 22 : 20,
      color: IS_FAST_FUND ? "#4D4D4D" : IS_HELP_FULL ? "#004262" : "#fff",
      justifyContent: "center",
      alignItems: "center",
      fontStyle: "normal",
      fontWeight: "bold",
    },
    payBox: {
      height: height * 0.05,
      paddingLeft: 10,
      paddingRight: 10,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: 10,
      backgroundColor: theme.colors.colorTheme.paymentChargeOffMultiThankBG,
    },
    titleTextStyle: {
      fontSize: isiPhoneLarge ? 18 : 16,
    },
    dataTextStyle: {
      fontSize: isiPhoneLarge ? 20 : 18,
    },
    multiResponseView: {
      marginBottom: 10,
    },
    paymentNumberView: {
      alignItems: "flex-start",
      marginVertical: 10,
      marginHorizontal: 10,
    },
    dateView: {
      height: height * 0.09,
      alignContent: "center",
      flexDirection: "row",
    },
    innerContainerRight: {
      flex: 0.6,
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "flex-end",
      paddingRight: 10,
    },
    innerContainerLeft: {
      flex: 0.4,
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "flex-end",
    },
    confirmationView: {
      height: height * 0.05,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginHorizontal: 10,
    },

    confirmationViewSinglePayment: {
      alignItems: "center",
      height: height * 0.05,
      marginHorizontal: 20,
      marginVertical: 10,
    },

    businessTextStyle: {
      fontSize: isiPhoneLarge ? 14 : 12,
      lineHeight: 16,
    },
    confirmationTextStyle: {
      fontSize: isiPhoneLarge ? 18 : 16,
    },

    homeButtonView: {
      alignItems: "center",
      marginVertical: 20,
    },
    bottomContainer: {
      marginTop: 20,
    },
  });
