/* eslint-disable prettier/prettier */
import { Dimensions, Platform, StyleSheet } from "react-native";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";
import { isLargeIphone } from "./iPhoneScreens";

const { height: screenHeight, width: screenWidth } = Dimensions.get("window");
const isiPhoneLarge = isLargeIphone();

export default StyleSheet.create({
  boxContainerStyles: {
    justifyContent: "center",
    marginBottom: 10,
    width: screenWidth - 10,
  },

  loanScheduleListMainContainer: {
    flexDirection: "row",
  },

  loanScheduleListContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  numberContainer: {
    position: "absolute",
    height: Dimensions.get("window").height * 0.039,
    justifyContent: "center",
    alignItems: "flex-start",
    backgroundColor: "transparent",
  },

  numberImageStyle: {
    alignItems: "center",
    justifyContent: "center",
    height: 45,
    width: 55,
    resizeMode: "contain",
  },
  calenderIconImageStyle: {
    resizeMode: "contain",
    height: isiPhoneLarge ? 20 : 18,
    width: isiPhoneLarge ? 26 : 24,
    marginRight: 2,
  },

  dataTextStyle: {
    fontSize: isiPhoneLarge ? 20 : 18,
  },

  firstColumnContainerStyle: {
    gap: 10,
  },

  secondColumnFlexend: {
    justifyContent: "flex-start",
    alignItems: "flex-end",
    flexDirection: "row",
    gap: 5,
  },

  paidNumberText: {
    fontSize: Platform.OS === "android" ? 20 : isiPhoneLarge ? 20 : 18,
    fontWeight: "bold",
    marginLeft: -10,
    marginTop: Platform.OS === "android" ? null : 2,
  },
  missedPaymentBox: {
    height: hp("6%"),
    width: wp("13%"),
    borderWidth: 2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 5,
  },
  maxlendMissedText: {
    paddingTop: Platform.OS === "android" ? 1 : 9,
    fontSize: Platform.OS === "android" ? 22 : isiPhoneLarge ? 30 : 28,
    textAlign: "center",
    fontWeight: "700",
    color: "#ffffff",
  },
  regularNumberContainer: {
    marginLeft: Platform.OS === "android" ? 0 : isiPhoneLarge ? 0 : 0,
    height: Dimensions.get("window").height * 0.08,
    justifyContent: "center",
    alignItems: "center",
  },
  regularNumberBox: {
    width:
      Platform.OS === "android"
        ? Dimensions.get("window").width * 0.14
        : isiPhoneLarge
        ? Dimensions.get("window").width * 0.12
        : Dimensions.get("window").width * 0.12,
    height:
      Platform.OS === "android"
        ? Dimensions.get("window").height * 0.06
        : isiPhoneLarge
        ? Dimensions.get("window").height * 0.05
        : Dimensions.get("window").height * 0.058,
    borderWidth: 1.5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  regularNumberText: {
    fontSize: Platform.OS === "android" ? 30 : isiPhoneLarge ? 30 : 28,
    fontWeight: "bold",
    paddingTop: 10,
  },
  maxlendRegularImage: {
    alignItems: "center",
    justifyContent: "center",
    height: Platform.OS === "android" ? 45 : isiPhoneLarge ? 50 : 45,
    width: Platform.OS === "android" ? 50 : isiPhoneLarge ? 50 : 45,
  },
  maxlendRegularText: {
    paddingTop: 2,
    fontSize: Platform.OS === "android" ? 21 : isiPhoneLarge ? 24 : 22,
    fontWeight: "bold",
  },
  helpfulRegularImage: {
    justifyContent: "center",
    height: 55,
    width: 55,
  },
  helpfulRegularText: {
    fontSize: Platform.OS === "android" ? 30 : isiPhoneLarge ? 30 : 28,
    fontWeight: "bold",
    textAlign: "center",
    paddingTop: 10,
  },
  defaultRegularImage: {
    justifyContent: "center",
    height: 55,
    width: 55,
  },
  defaultRegularText: {
    fontSize: Platform.OS === "android" ? 28 : isiPhoneLarge ? 28 : 28,
    fontWeight: "bold",
    textAlign: "center",
    marginLeft: -15,
    lineHeight: 28,
  },
});
