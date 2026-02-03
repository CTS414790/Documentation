import { StyleSheet } from "react-native";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import { isLargeIphone } from "../../containers/styles/iPhoneScreens";
import { IS_FAST_FUND, IS_HELP_FULL } from "../../utils/AppUtils";
const isiPhoneLarge = isLargeIphone();
export default StyleSheet.create({
  menuActiveStyle: {
    marginTop: 47,
    height: 60,
    width: 80,
    resizeMode: "contain",
  },
  menuInactiveStyle: {
    marginTop: hp("6%"),
    height: 40,
    width: 42,
    resizeMode: "contain",
  },
  menuTextStyle: {
    fontSize: isiPhoneLarge ? 14 : 12,
    fontWeight: "bold",
    textAlign: "center",
    paddingHorizontal: 2,
    paddingVertical: 5,
    width: "100%",
  },
  tabBarStyle: {
    position: "absolute",
    justifyContent: "space-evenly",
    backgroundColor: IS_FAST_FUND ? "#1F4F5E" : IS_HELP_FULL ? "#004262" : "#000",
    height: hp("12%"),
  },
  tabIconMainView: {
    justifyContent: "center",
    flexDirection: "column",
    alignItems: "center",
    width: 80,
  },
});
