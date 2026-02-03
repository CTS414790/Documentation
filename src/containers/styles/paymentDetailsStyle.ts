/* eslint-disable prettier/prettier */
import { Dimensions, StyleSheet } from "react-native";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";
import DeviceInfo from "react-native-device-info";
import { fastFundBundleId, helpFulBundleId } from "../../utils/constant";
import { isLargeIphone } from "./iPhoneScreens";
const isiPhoneLarge = isLargeIphone();
const bundleIds = DeviceInfo.getBundleId();
const { width } = Dimensions.get("window");

export default StyleSheet.create({
  mainViewStyle: {
    alignItems: "center",
    flex: 1,
  },
  mainBody: {
    flex: 1,
    width: width - 25,
    alignItems: "center",
  },
  titleBodyStyle: {
    flexDirection: "column",
    justifyContent: "space-around",
    marginLeft: wp("2%"),
  },
  titleStyle: { fontSize: isiPhoneLarge ? 15 : 13 },
  dataBodyStyle: {
    flexDirection: "column",
    justifyContent: "space-around",
    width: width - 25,
    marginLeft: wp("4.5%"),
  },
  dataStyle: {
    color:
      bundleIds === fastFundBundleId || bundleIds === helpFulBundleId
        ? "#4D4D4D"
        : "#fff",
    fontSize: isiPhoneLarge ? 15 : 13,
    fontStyle: "italic",
  },
  APIdataStyle: {
    color:
      bundleIds === fastFundBundleId || bundleIds === helpFulBundleId
        ? "#4D4D4D"
        : "#fff",
    fontSize: 18,
  },
});
