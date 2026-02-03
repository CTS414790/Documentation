import { Dimensions, StyleSheet } from "react-native";
import { isLargeIphone } from "./iPhoneScreens";
const isiPhoneLarge = isLargeIphone();

const { width } = Dimensions.get("window");
export default StyleSheet.create({
  mainView: {
    marginHorizontal: 20,
    marginTop: 20,
    width: width - 40,
  },
  repaymentpaidOffTextStyle: {
    fontSize: isiPhoneLarge ? 24 : 22,
    fontWeight: "bold",
  },
  bottomContainer: {
    marginTop: isiPhoneLarge ? "2%" : "1%",
  },
  chargeOffPastDueTextStyle: {
    marginTop: 5,
    fontSize: isiPhoneLarge ? 20 : 18,
    textAlign: "center",
  },

  chargeOffPayment: {
    fontSize: isiPhoneLarge ? 20 : 18,
    marginBottom: 2,
    textAlign: "center",
  },
});
