import { Platform, StyleSheet } from "react-native";
import { isLargeIphone } from "./iPhoneScreens";
const isiPhoneLarge = isLargeIphone();

export default StyleSheet.create({
  backImage: {
    flex: 1,
    resizeMode: "cover",
  },
  headerText: {
    fontSize: Platform.OS === "android" ? 22 : isiPhoneLarge ? 22 : 18,
    lineHeight: isiPhoneLarge ? 25 : 20,
  },
  subHeaderText: {
    fontSize: Platform.OS === "android" ? 14 : isiPhoneLarge ? 18 : 16,

    textAlign: "left",
  },
  menuImageIcon: {
    height: Platform.OS === "android" ? 40 : isiPhoneLarge ? 40 : 35,
    width: Platform.OS === "android" ? 35 : isiPhoneLarge ? 35 : 30,
    resizeMode: "contain",
    alignSelf: "center",
  },
  resetImageIcon: {
    height: 40,
    width: 35,
    resizeMode: "contain",
  },
  loginFooter: {
    position: "absolute",
    bottom: "15%",
    left: 0,
    right: 0,
  },
  policyText: {
    fontSize: Platform.OS === "android" ? 24 : isiPhoneLarge ? 24 : 22,
    textAlign: "left",
    paddingTop: 2,
  },
  versionText: {
    fontSize: Platform.OS === "android" ? 24 : isiPhoneLarge ? 24 : 22,
    textAlign: "left",
    marginVertical: 10,
    paddingTop: 2,
  },
  settingsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: "5%",
    alignItems: "center",
  },
  footerStyle: {
    marginBottom: isiPhoneLarge ? 150 : 140,
  },
});
