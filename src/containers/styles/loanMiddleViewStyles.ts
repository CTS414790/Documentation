import { Dimensions, Platform, StyleSheet } from "react-native";
import { isLargeIphone } from "./iPhoneScreens";
import { IS_FAST_FUND, IS_HELP_FULL, IS_LEVEL_UP } from "../../utils/AppUtils";

const isiPhoneLarge = isLargeIphone();
const { width } = Dimensions.get("window");

const getBackgroundColor = () => {
  if (IS_FAST_FUND) return "#fff";
  if (IS_HELP_FULL) return "#004262";
  if (IS_LEVEL_UP) return "#1E4547";
  else return "#13231b";
};
const bgColor = getBackgroundColor();

export default StyleSheet.create({
  paymentCompleteOuterContainer: {
    width: width * 0.9,
    height: "auto",
    flexDirection: "row",
    borderWidth: 1,
    marginVertical: 10,
  },
  nextPaymentContainer: {
    width: width * 0.45,
    backgroundColor: "transparent",
    alignItems: "center",
    justifyContent: "center",
  },
  nextPaymentTextStyle: {
    fontSize: isiPhoneLarge ? 18 : 15,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  nextPaymentValueContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    width: width * 0.22,
  },
  nextPaymentValueTextStyle: {
    fontSize: isiPhoneLarge ? 20 : 18,
    fontWeight: "700",
  },

  amountContainer: {
    width: width * 0.45,
    alignItems: "center",
    justifyContent: "center",
  },
  iconTrayContainer: {
    paddingLeft: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: bgColor,
    width: width - 10,
  },

  iconTrayInnerImageStyle: {
    height: 50,
    width: width,
    resizeMode: "contain",
  },

  duedateContainer: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 10,
  },
  dueDateFontStyle: {
    fontSize: isiPhoneLarge ? 16 : 14,
    fontStyle: "italic",
  },

  expandIconTrayContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    backgroundColor: bgColor,
    shadowColor: "black",
    shadowOffset: { width: 10, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: Platform.OS === "ios" ? 5 : 10,
    elevation: Platform.OS === "ios" ? 4 : 10,
    width: width - 10,
  },
  verticalStackStyle: {
    paddingTop: 5,
    padding: 20,
  },
  horizontalStackStyle: {
    alignItems: "center",
    marginVertical: 2,
    gap: 4,
  },
  TextStyle: {
    fontSize: isiPhoneLarge ? 16 : 14,
    textTransform: "capitalize",
  },
  iconStyle: {
    height: isiPhoneLarge ? 22 : 20,
    width: isiPhoneLarge ? 22 : 20,
    resizeMode: "contain",
  },
});
