/* eslint-disable prettier/prettier */
import { Dimensions, StyleSheet } from "react-native";
import { isLargeIphone } from "./iPhoneScreens";
import { IS_MAX_LEND } from "../../utils/AppUtils";
const isiPhoneLarge = isLargeIphone();
const { height, width } = Dimensions.get("window");

export default StyleSheet.create({
  mainViewStyle: {
    alignItems: "center",
    flex: 1,
  },
  mainBody: {
    height: height / 4,
    width: width - 25,
    alignItems: "center",
    marginBottom: 10,
  },
  mainContainer: {
    width: width - 25,
    height: height / 6,
    flexDirection: "column",
    justifyContent: "space-evenly",
    alignItems: "flex-start",
  },
  titleStyle: {
    width: width * 0.4,
    justifyContent: "center",
    alignItems: "flex-start",
    paddingLeft: IS_MAX_LEND ? 10 : 4,
  },
  dataStyle: {
    width: width * 0.53,
    justifyContent: "center",
    alignItems: "flex-end",
    paddingRight: IS_MAX_LEND ? 10 : 20,
  },
  missedStyle: {
    width: width * 0.4,
    justifyContent: "center",
    alignItems: "flex-start",
    paddingLeft: IS_MAX_LEND ? 10 : 4,
  },
  rowStyle: { flexDirection: "row" },
  textStyle: {
    fontSize: isiPhoneLarge ? 15 : 13,
    textTransform: "uppercase",
  },
  dataTextStyle: {
    fontSize: isiPhoneLarge ? 18 : 15,
  },
});
