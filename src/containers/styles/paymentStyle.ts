/* eslint-disable prettier/prettier */
import { Dimensions, Platform, StyleSheet } from "react-native";
import { isLargeIphone } from "./iPhoneScreens";

const { height, width } = Dimensions.get("window");
const isiPhoneLarge = isLargeIphone();

export default StyleSheet.create({
  noNetworkBackImage: {
    flex: 1,
    resizeMode: "cover",
  },
  backImage: {
    flex: 1,
    resizeMode: "cover",
  },
  homeOtherLoanStatus: {
    paddingTop: "14%",
  },
  endText: {
    marginTop: 40,
    marginHorizontal: 10,
  },
  typeStyle: { paddingTop: 19 },
  dateStyle: { paddingTop: 10 },
  reviewStyle: { paddingTop: 0 },
  thanksStyle: {
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
    width: "100%",
  },

  staticTextStyle: {
    fontSize: Platform.OS === "android" ? 14 : isiPhoneLarge ? 14 : 12,
    lineHeight: 20,
  },
});
