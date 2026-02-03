/* eslint-disable prettier/prettier */
import { StyleSheet, Dimensions } from "react-native";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import { isLargeIphone } from "./iPhoneScreens";
const isiPhoneLarge = isLargeIphone();
const { height } = Dimensions.get("window");
export default StyleSheet.create({
  MainStyle: {
    paddingBottom: hp("15%"),
  },
  ImageStyle: {
    resizeMode: "contain",
    width: 35,
    alignSelf: "center",
    height: 30,
  },
  ImageArrowStyle: {
    alignSelf: "flex-end",
    marginRight: 30,
    height: 15,
    width: 10,
    bottom: 6,
  },
  Divider: {
    marginTop: 30,
    width: isiPhoneLarge ? 400 : 350,
    opacity: 0.3,
    height: height * 0.0015,
    alignSelf: "center",
  },
  HomeStyle: {
    fontSize: isiPhoneLarge ? 24 : 22,
  },
  mainContainer: {
    flexDirection: "column",
    justifyContent: "space-between",
    flex: 1,
  },
  menuItemContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
