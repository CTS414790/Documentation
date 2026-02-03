import { Dimensions, StyleSheet, Platform } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { isLargeIphone } from "./iPhoneScreens";
import { IS_FAST_FUND, IS_HELP_FULL } from "../../utils/AppUtils";

const isiPhoneLarge = isLargeIphone();
export default StyleSheet.create({
  MainBoxStyle: {
    width: "100%",
    height: Dimensions.get("window").height < 690 ? hp("100%") : hp("90%"),
    flex: 2,
    marginTop: "3%",
    marginVertical: "2%",
  },
  backImage: {
    flex: 1,
    resizeMode: "cover",
  },
  noNetworkBackImage: {
    flex: 1,
    resizeMode: "cover",
  },

  currentLevelTitle: {
    fontSize: Platform.OS === "android" ? 18 : isiPhoneLarge ? 18 : 16,
  },
  currentLevel: {
    fontSize: isiPhoneLarge ? 18 : 16,
    textTransform: "uppercase",
  },
  levelTitleOpen: {
    fontSize: IS_FAST_FUND
      ? Platform.OS === "android"
        ? 21
        : isiPhoneLarge
        ? 21
        : 19
      : IS_HELP_FULL
      ? Platform.OS === "android"
        ? 20
        : isiPhoneLarge
        ? 21
        : 19
      : Platform.OS === "android"
      ? 16
      : isiPhoneLarge
      ? 16
      : 14,
    textTransform: "uppercase",
  },
  levelTitleClose: {
    fontSize:
      Platform.OS === "android"
        ? IS_HELP_FULL
          ? 19
          : 20
        : isiPhoneLarge
        ? 20
        : 18,
    textTransform: "uppercase",
  },
  loanTitle: {
    fontSize: Platform.OS === "android" ? 16 : isiPhoneLarge ? 18 : 16,
    marginBottom: 8,
  },
  loanDescription: {
    fontSize: Platform.OS === "android" ? 18 : isiPhoneLarge ? 18 : 16,
    marginBottom: 10,
  },
  loanSubDescription: {
    fontSize: Platform.OS === "android" ? 15 : isiPhoneLarge ? 16 : 15,
  },
  rewardsLevel: {
    fontSize: Platform.OS === "android" ? 18 : isiPhoneLarge ? 18 : 16,
    textAlign: "left",
    top: 2,
  },
  preferredImage: {
    width: IS_FAST_FUND ? "125%" : "100%",
    height: IS_FAST_FUND ? "125%" : "100%",
    alignSelf: "center",
    resizeMode: "contain",
  },
  starImage: {
    width: IS_FAST_FUND ? "85%" : IS_HELP_FULL ? "75%" : "60%",
    height: "50%",
    alignSelf: "center",
    resizeMode: "contain",
  },
  rewardsFooter: {
    bottom: Platform.OS === "android" ? 0 : 5,
    height: Platform.OS === "android" ? 70 : isiPhoneLarge ? 90 : 70,
    width: "100%",
    alignItems: "center",
    top: "10%",
  },
});
