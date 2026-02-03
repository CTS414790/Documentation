import { Dimensions, StyleSheet, ViewStyle } from "react-native";
import { isLargeIphone } from "./iPhoneScreens";
const { height, width } = Dimensions.get("window");

const isiPhoneLarge = isLargeIphone();
const viewContainerStyle: ViewStyle = {
  width: width * 0.08,
  height: height * 0.04,
  justifyContent: "center",
  alignItems: "center",
  borderWidth: 1,
  marginRight: 8,
};

export const paymentTitleStyles = (theme: any) =>
  StyleSheet.create({
    activeMainViewContainer: {
      flexDirection: "row",
      justifyContent: "flex-start",
      height: height * 0.05,
      alignItems: "center",
      marginTop: 10,
    },

    inActiveMainViewContainer: {
      flexDirection: "row",
      justifyContent: "flex-start",
      height: height * 0.05,
      alignItems: "center",
      marginTop: 10,
    },

    activeViewContainer: {
      ...viewContainerStyle,
      opacity: 1,
      borderColor: "transparent",
    },
    inActiveViewContainer: {
      ...viewContainerStyle,
      opacity: 0.5,
      borderColor: theme.colors.colorTheme.paymentMethodCirText,
    },

    fastFundTitleIndexTextStyle: {
      fontWeight: "700",
      fontSize: 20,
      paddingLeft: 6,
      justifyContent: "center",
    },

    titleIndexTextStyle: {
      fontWeight: "700",
      fontSize: isiPhoneLarge ? 20 : 18,
    },

    displayTextActiveStyle: {
      textTransform: "uppercase",
      fontFamily: theme.fonts.fontBrand.paymentMethodActiveTitle,
      fontStyle: "normal",
      fontWeight: "700",
      fontSize: isiPhoneLarge ? 20 : 18,
      opacity: 1,
    },
    displayTextInActiveStyle: {
      textTransform: "uppercase",
      fontFamily: theme.fonts.fontBrand.paymentMethodInactiveTitle,
      fontStyle: "normal",
      fontWeight: "700",
      fontSize: isiPhoneLarge ? 20 : 18,
      opacity: 0.5,
    },
    imageIconStyle: {
      justifyContent: "center",
      height: isiPhoneLarge ? 35 : 30,
      width: isiPhoneLarge ? 35 : 30,
    },
  });
