/* eslint-disable prettier/prettier */
import { Dimensions, Platform, StyleSheet } from "react-native";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import Color from "../../theme/Color";
import { isLargeIphone } from "./iPhoneScreens";
import { IS_FAST_FUND, IS_HELP_FULL } from "../../utils/AppUtils";
import { VerticleDivider } from "../../theme/BackgroundColor";
const isiPhoneLarge = isLargeIphone();
const { height: screenHeight, width: screenWidth } = Dimensions.get("window");

export default StyleSheet.create({
  loanDetailsMainConatainerStyle: {
    height: hp("36%"),
    width: screenWidth,
  },
  loanDetailsMainBox: {
    width: "100%",
    height: screenHeight < 690 ? hp("100%") : hp("80%"),
    padding: 10,
    flex: 1,
  },
  MainBoxStyle: {
    alignItems: "center",
    marginTop: -hp("12%"),
  },
  centerAlignStyle: {
    alignItems: "center",
    justifyContent: "center",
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
    textAlign: "center",
    fontWeight: "bold",
  },
  loanDetailsCenterStyle: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: Platform.OS === "android" ? 8 : isiPhoneLarge ? 30 : 20,
    width:
      Platform.OS === "android"
        ? screenWidth - 80
        : isiPhoneLarge
          ? screenWidth - 80
          : screenWidth - 50,
    alignItems: "center",
    alignSelf: "center",
    marginRight: Platform.OS === "android" ? 10 : 2,
  },
  centerTextStyle: {
    alignItems: "flex-start",
  },
  loanHeadingTextStyle: {
    fontSize: Platform.OS === "android" ? 15 : isiPhoneLarge ? 16 : 14,
  },
  loanDataTextStyle: {
    fontSize: Platform.OS === "android" ? 15 : isiPhoneLarge ? 16 : 14,
  },
  loanInterest: {
    fontSize: 12.5,
    textAlign: "center",
    marginTop: IS_HELP_FULL
      ? Platform.OS === "android"
        ? hp("1%")
        : hp("2%")
      : hp("1%"),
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

  repaymentpaidOffTextStyle: {
    fontSize: 24,
    fontWeight: "bold",
  },
  BoxDataStyle: {
    marginTop: 1,
    fontWeight: "bold",
    fontSize: Platform.OS === "android" ? 20 : isiPhoneLarge ? 22 : 20,
    marginBottom: hp("1%"),
    lineHeight: 22,
  },
  BoxTextStyle: {
    color: IS_FAST_FUND ? "#4D4D4D" : IS_HELP_FULL ? "#4D4D4D" : Color.white,
    marginTop: 4,
    fontSize: isiPhoneLarge ? 16 : 15,
    fontWeight: 300,
  },
  contentContainer: {
    flexDirection: "column",
    flex: 1,
    justifyContent: "center",
    paddingBottom: 200,
    marginTop: 50,
  },
  combinedTextContainer: {
    flexDirection: "row",
    justifyContent: "center",
  },
  loanDetailsTitle: {
    fontSize: 14,
  },
  loanDetailsRightimage: {
    resizeMode: "contain",
    opacity: 0.5,
  },
  loanDetailsLeftimage: {
    resizeMode: "contain",
  },
  loanDetailsWarningText: {
    marginTop: 10,
    fontSize: isiPhoneLarge ? 16 : 14,
  },
  warningIcon: {
    resizeMode: "contain",
    height: 38,
    width: 40,
  },
  problemStatusContent: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  loanDetailsVerticalDivider: {
    height: "100%",
    width: Dimensions.get("window").width * 0.002,
    backgroundColor: "white",
    marginRight: 2,
    marginLeft: 2,
  },
  contactMessageStyle: {
    marginTop: 20,
    fontSize: isiPhoneLarge ? 16 : 14,
  },
  contactMessageStyleLower: {
    fontSize: isiPhoneLarge ? 16 : 14,
  },

  //HomeLower Styles

  topContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginTop: 20,
    marginBottom: 30,
    width: "100%",
    paddingHorizontal: 20,
  },

  textContainer: {
    alignItems: "flex-start",
  },
  scheduleContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    backgroundColor: "transparent",
    borderWidth: 1.25,
    width: 120,
    padding: 10,
    borderColor: VerticleDivider,
  },

  scheduleTextStyleBold: {
    fontSize: isiPhoneLarge ? 24 : 22,
    fontWeight: "700",
  },
  scheduleTextStyle: {
    fontSize: isiPhoneLarge ? 24 : 22,
  },

  bottomContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
  },

  divider: {
    height: "100%",
    width: screenWidth * 0.0025,
    backgroundColor: VerticleDivider,
  },
});
