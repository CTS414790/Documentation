/* eslint-disable prettier/prettier */
import { Platform, StyleSheet } from "react-native";
import { isLargeIphone } from "./iPhoneScreens";
const isiPhoneLarge = isLargeIphone();

export default StyleSheet.create({
  noNetworkBackImage: {
    flex: 1,
    resizeMode: "cover",
  },
  HeadingStyle: {
    fontSize: Platform.OS === "android" ? 28 : isiPhoneLarge ? 28 : 25,
    textAlign: "center",
    marginVertical: 24,
  },
  MainStyle: {
    margin: 10,
    flex: 1,
    alignItems: "center",
  },
  homeOtherLoanStatus: {
    paddingTop: "14%",
  },
  Topimage: {
    marginTop: 20,
  },
  backImage: {
    resizeMode: "cover",
  },
  MainBoxStyle: {
    width: "100%",
    height: "auto",
    paddingBottom: 10,
    flex: 1,
    paddingTop: 10,
  },
  ViewStyle: {
    //marginVertical: 10,
    padding: 1,
    marginRight: 10,
  },
  toggleIcon: {
    height: 15,
    width: 15,
    resizeMode: "contain",
  },
  expandedView: {
    marginVertical: 20,
    marginHorizontal: 10,
  },
  amountRow: {
    flexDirection: "row",
    justifyContent: "center",
  },
  loanAmountText: {
    fontWeight: "700",
    textTransform: "uppercase",
    fontSize: isiPhoneLarge ? 26 : 24,
    paddingTop: 10,
  },
  loanAmountValue: {
    fontWeight: "700",
    fontSize: isiPhoneLarge ? 26 : 24,
    paddingTop: 5,
    paddingLeft: 5,
  },
  detailsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 5,
  },
  rewardsContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 4,
  },
  paymentsContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 4,
  },
  loanNumberContainer: {
    width: "45%",
    flexDirection: "row",
    justifyContent: "flex-start",
    gap: 4,
  },
  dateContainer: {
    width: "55%",
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 4,
  },
  detailLabel: {
    fontWeight: "700",
    textTransform: "uppercase",
    fontSize: Platform.OS === "android" ? 14 : isiPhoneLarge ? 16 : 14,
    lineHeight: isiPhoneLarge ? 30 : 25,
  },
  detailValue: {
    fontWeight: "700",
    fontSize: Platform.OS === "android" ? 14 : isiPhoneLarge ? 16 : 14,
    textTransform: "uppercase",
    lineHeight: isiPhoneLarge ? 30 : 25,
  },
  statusMessageContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  paidOffContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  paidOffImage: {
    height: 280,
    width: 280,
    resizeMode: "contain",
  },

  loanDetailsTitle: {
    fontSize: isiPhoneLarge ? 20 : 18,
    marginRight: 10,
  },
  loanDetailsPastDueText: {
    fontSize: isiPhoneLarge ? 15 : 13,
  },
});
