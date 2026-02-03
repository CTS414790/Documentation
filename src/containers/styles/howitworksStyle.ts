import { Dimensions, Platform, StyleSheet } from "react-native";
import { WhiteColor } from "../../theme/BackgroundColor";
import { isLargeIphone } from "./iPhoneScreens";
import { IS_MAX_LEND } from "../../utils/AppUtils";
const { width: screenWidth } = Dimensions.get("window");
const isiPhoneLarge = isLargeIphone();
export default StyleSheet.create({
  backImage: {
    flex: 1,
    resizeMode: "cover",
    justifyContent: "center",
  },
  secureText: {
    fontSize: Platform.OS === "android" ? 13 : isiPhoneLarge ? 15 : 13,
    paddingRight: 10,
    marginVertical: 5,
    marginLeft: IS_MAX_LEND ? null : 3,
  },
  fundingText: {
    fontSize: Platform.OS === "android" ? 11 : isiPhoneLarge ? 14 : 12,
    textAlign: "center",
    marginHorizontal: 10,
    bottom: 5,
  },
  fundingText1: {
    fontSize: Platform.OS === "android" ? 11 : isiPhoneLarge ? 14 : 12,
    textAlign: "center",
    marginHorizontal: 10,
  },
  dotStyle: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 5,
    backgroundColor: WhiteColor,
  },
  image: {
    alignSelf: "flex-end",
    width: screenWidth - 43,
    height: screenWidth - 40,
    resizeMode: "contain",
  },
  arrowimageLeft: {
    resizeMode: "contain",
    height: 38,
    width: 10,
    left: IS_MAX_LEND ? 7 : 5,
  },
  arrowimageLeftInactive: {
    resizeMode: "contain",
    height: 38,
    width: 10,
    left: IS_MAX_LEND ? 7 : 5,
    opacity: 0.3,
  },
  arrowimageRight: {
    resizeMode: "contain",
    height: 38,
    width: 10,
    alignSelf: "flex-end",
    right: IS_MAX_LEND ? 7 : 5,
  },
  arrowimageRightInactive: {
    resizeMode: "contain",
    height: 38,
    width: 10,
    alignSelf: "flex-end",
    right: IS_MAX_LEND ? 7 : 5,
    opacity: 0.3,
  },
  subHeaderStyle: {
    width: Platform.OS === "android" ? "90%" : "90%",
    fontSize: Platform.OS === "android" ? 15 : isiPhoneLarge ? 17 : 15,
    opacity: 0.8,
    letterSpacing: 0.3,
    left: IS_MAX_LEND ? 6 : 0,
  },
  subParaStyle: {
    width: Dimensions.get("window").width - 200,
    fontSize: Platform.OS === "android" ? 15 : isiPhoneLarge ? 17 : 15,
    paddingRight:
      Platform.OS === "android" ? "18%" : isiPhoneLarge ? "10%" : "10%",
    letterSpacing: 0.5,
    alignItems: "flex-start",
    justifyContent: "flex-start",
  },
  HeaderText2: {
    fontSize: Platform.OS === "android" ? 16 : isiPhoneLarge ? 16 : 14,
    paddingRight: 4,
    paddingTop: 6,
  },
  arrowImageView: {
    flexDirection: "row",
    alignItems: "center",
  },
  alignView: {
    alignItems: "center",
    marginTop: 20,
  },
  carouselView: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: IS_MAX_LEND
      ? Platform.OS === "ios"
        ? null
        : 25
      : Platform.OS === "ios"
      ? null
      : 25,
  },
  insideView: {
    width: Dimensions.get("window").width - 190,
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
  },
  row: {
    flexDirection: "row",
    width: Dimensions.get("window").width - 190,
    marginBottom: 6,
  },
  box: {
    width: Dimensions.get("window").width * 0.06,
    height: 25,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 6,
  },
  num: {
    fontWeight: "700",
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
  },
  subHeaderBox: {
    width: Dimensions.get("window").width - 185,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  carouselItemContainer: {
    justifyContent: "center",
    alignContent: "center",
    marginHorizontal: 12,
  },
  container: { flex: 1, backgroundColor: "transparent" },
  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 10,
  },
});
