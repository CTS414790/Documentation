/* eslint-disable prettier/prettier */
import { StyleSheet, Platform, Dimensions } from "react-native";
import { ChargeOffCircularBarColor2 } from "../../theme/BackgroundColor";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { isLargeIphone } from "./iPhoneScreens";
import { IS_LEVEL_UP } from "../../utils/AppUtils";

const isiPhoneLarge = isLargeIphone();

export default StyleSheet.create({
  homeTitle: {
    textAlign: "center",
    fontWeight: "bold",
    fontSize: Platform.OS === "android" ? 28 : isiPhoneLarge ? 28 : 25,
    lineHeight: 30,
  },
  noNetworkBackImage: {
    flex: 1,
    resizeMode: "cover",
  },
  homeLowerStyle: {
    marginTop: 40,
  },
  homeOtherLoanStatus: {
    marginTop: 10,
  },
  homeDetailsNextTitle: {
    textAlign: "center",
    fontSize: isiPhoneLarge ? 20 : 18,
    marginTop: wp(3),
    marginBottom: wp("2%"),
  },

  backImage: {
    flex: 1,
    resizeMode: "cover",
    justifyContent: "flex-start",
  },
  Leftimage: {
    resizeMode: "contain",
    opacity: 0.5,
    top: IS_LEVEL_UP && Platform.OS === "ios" ? 3 : null,
  },

  loanDetailsRightimage: {
    resizeMode: "contain",
    opacity: 0.5,
  },
  loanDetailsLeftimage: {
    resizeMode: "contain",
  },
  delinquencyRightimage: {
    resizeMode: "contain",
    opacity: 0.5,
  },
  delinquencyLeftimage: {
    resizeMode: "contain",
  },
  payOffLeftArrow: {
    width: 35,
    height: 35,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    zIndex: 4,
    left: 0,
    backgroundColor: "transparent",
  },

  loanDetailsLeftArrow: {
    width: 35,
    height: 35,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    left: 0,
    backgroundColor: "transparent",
  },
  loanDetailsRightArrow: {
    width: 35,
    height: 35,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    zIndex: 4,
    right: 0,
    backgroundColor: "transparent",
  },
  ChargeOffLoanDetailsLeftArrow: {
    width: 35,
    height: 35,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    zIndex: 4,
    left: 0,
    backgroundColor: "transparent",
  },
  ChargeOffLoanDetailsRightArrow: {
    width: 35,
    height: 35,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    zIndex: 4,
    right: 0,
    backgroundColor: "transparent",
  },
  MainBoxStyle: {
    flex: 1,
    alignItems: "center",
  },
  animatedProgressStyle: {
    justifyContent: "center",
  },
  goodStandingAnimatedProgressStyle: {
    height: Dimensions.get("window").height * 0.4,
  },
  chargeOffanimatedProgressStyle: {
    justifyContent: "center",
    backgroundColor: ChargeOffCircularBarColor2,
    borderRadius: hp("20%"),
  },

  heavyTextSyle: {
    fontSize: isiPhoneLarge ? 60 : 50,
    lineHeight: isiPhoneLarge ? 100 : 60,
  },
  largeTextStyle: {
    fontSize: isiPhoneLarge ? 26 : 22,
    fontWeight: "bold",
    fontFamily: "fontBrand.circularBarText",
    lineHeight: 30,
  },
  smallTextStyle: {
    fontSize: isiPhoneLarge ? 14 : 12,
    fontFamily: "fontBrand.circularBarText",
    textAlign: "center",
  },
  goodStandingText: {
    fontSize: isiPhoneLarge ? 18 : 16,
  },

  //CircularProgressCard styles

  Rightimage: {
    resizeMode: "contain",
    top: IS_LEVEL_UP && Platform.OS === "ios" ? 3 : null,
  },
  payOffRightArrow: {
    width: 35,
    height: 35,
    flex: 1,
    justifyContent: "center",
    position: "absolute",
    alignItems: "center",
    zIndex: 4,
    right: 0,
    backgroundColor: "transparent",
  },
  innerCircle: {
    flex: 1,
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 4,
  },
});
