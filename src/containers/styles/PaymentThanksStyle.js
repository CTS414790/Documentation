/* eslint-disable prettier/prettier */
import { Dimensions, StyleSheet } from "react-native";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";
import DeviceInfo from "react-native-device-info";
import { fastFundBundleId, helpFulBundleId } from '../../utils/constant';

const bundleIds = DeviceInfo.getBundleId();

const { height, width } = Dimensions.get("window");

export default StyleSheet.create({
  mainViewStyle: {
    alignItems: "center",
    height:'100%',
  },
  mainBody: {
    height: height / 4.5,
    width: width - 25,
    alignItems: "center",
    marginBottom: 70,
  },
  topHeadingText: {
    // marginLeft: wp("2%"),
    marginBottom: hp("0.3%"),
    fontSize: 25,
    color:  bundleIds===fastFundBundleId || bundleIds=== helpFulBundleId ? "#1F4F5E":"#fff",
    justifyContent: "center",
    alignItems: "center",
    fontStyle: "normal",
    fontWeight: "700",
  },
  nextHeadingText: {
    // marginLeft: wp("2%"),
    marginBottom: hp("3.5%"),
    fontSize: 20,
    color: bundleIds===fastFundBundleId || bundleIds=== helpFulBundleId ? "#4D4D4D":"#fff",
    justifyContent: "center",
    alignItems: "center",
    fontStyle: "normal",
    fontWeight: "700",
  },
  payBox: {
    height: height * 0.05,
    width: width - 25,
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    marginBottom: 10,
  },
  titleStyle: {
    width: width * 0.27,
    justifyContent: "center",
    alignItems: "flex-start",
    paddingLeft: 10
  },
  dataStyle: {
    width: width * 0.66,
    justifyContent: "center",
    alignItems: "flex-end",
    paddingRight: 10
  },
});
