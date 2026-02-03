/* eslint-disable prettier/prettier */
import { Dimensions, StyleSheet, Platform } from "react-native";
import { isLargeIphone } from "./iPhoneScreens";

const { width } = Dimensions.get("window");
const isiPhoneLarge = isLargeIphone();

export default StyleSheet.create({
  mainBody: {
    width: width - 25,
  },

  ReviewPayText: {
    fontSize: Platform.OS === "android" ? 16 : isiPhoneLarge ? 16 : 14,
  },
  ReviewBalanceAmt: {
    fontSize: Platform.OS === "android" ? 18 : isiPhoneLarge ? 18 : 16,
  },

  ReviewPayOffAmt: {
    fontSize: Platform.OS === "android" ? 20 : isiPhoneLarge ? 20 : 18,
    textAlign: "right",
  },
  reviewSubtitle: {
    fontSize: Platform.OS === "android" ? 14 : isiPhoneLarge ? 14 : 12,
  },

  CheckingAcctText: {
    fontSize: Platform.OS === "android" ? 16 : isiPhoneLarge ? 18 : 16,
    textTransform: "uppercase",
  },
  ReviewPayFrom: {
    fontSize: Platform.OS === "android" ? 15 : isiPhoneLarge ? 15 : 13,
    marginTop: 5,
  },

  innerNextParentView: {
    justifyContent: "flex-end",
    alignItems: "center",
    flexDirection: "row",
  },
  reviewNextDataView: {
    width: "35%",
    right: 10,
  },

  innerPlusParent: {
    flexDirection: "row",
    width: width - 25,
  },

  innerPlusParentView1: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems:"center",
    marginRight: 10,
  },
  reviewPlusChildView: {
    width: Platform.OS === "android" ? "50%" : isiPhoneLarge ? "50%" : "60%",
  },
  reviewPlusDataView: {
    width: "30%",
  },

  reviewPlusDataViewAdditional: {
    width: "35%",
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
  },
});
