import { Dimensions, Platform, StyleSheet } from "react-native";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import { isLargeIphone } from "./iPhoneScreens";
import { IS_FAST_FUND, IS_HELP_FULL, IS_LEVEL_UP } from "../../utils/AppUtils";

const isiPhoneLarge = isLargeIphone();

export default StyleSheet.create({
  TopStyle: {
    flex: 1,
    flexDirection: "row",
    marginTop: 30,
    alignItems: "center",
  },
  headerStyle: {
    width: "76%",
    fontSize: isiPhoneLarge ? 20 : 18,
    paddingLeft: 10,
    top: Platform.OS === "android" ? 10 : 1,
    textTransform: "uppercase",
    fontStyle: "normal",
    textAlign: "left",
  },
  statusBar: {
    height: Platform.OS === "android" ? 15 : isiPhoneLarge ? 25 : 12,
  },
  callIconStyle: {
    height: IS_FAST_FUND ? 22 : IS_HELP_FULL ? 25 : 30,
    width: IS_FAST_FUND ? 22 : IS_HELP_FULL ? 25 : 30,
    resizeMode: "contain",
    top: 0,
  },
  NotificationStyle: {
    height: IS_FAST_FUND ? 20 : 22,
    width: IS_FAST_FUND ? 20 : 22,
    flex: 1,
    resizeMode: "contain",
  },
  MainBoxStyle: {
    width: "100%",
    justifyContent: "center",
    height: hp("12%"),
  },
  badge: {
    height: 14,
    width: 14,
    borderRadius: 20,
    backgroundColor: "#85F2A0",
    zIndex: 9,
    alignSelf: "flex-end",
    top: 10,
    alignItems: "center",
    justifyContent: "center",
  },
});
