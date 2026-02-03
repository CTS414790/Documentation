/* eslint-disable prettier/prettier */
import { StyleSheet } from "react-native";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import { isLargeIphone } from "./iPhoneScreens";

const isiPhoneLarge = isLargeIphone();

export default StyleSheet.create({
  textContainerStyle: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    marginTop: -hp("12%"),
    marginHorizontal: 15,
  },
  networkBackImage: {
    flex: 1,
    resizeMode: "cover",
    justifyContent: "center",
    alignItems: "center",
  },

  headerFont: {
    fontSize: isiPhoneLarge ? 26 : 24,
    fontWeight: 700,
  },
  contentFont: {
    fontSize: isiPhoneLarge ? 18 : 16,
  },

  ceterView: {
    marginTop: 20,
  },
  lowerView: {
    marginTop: 20,
  },
});
