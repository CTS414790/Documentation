/* eslint-disable prettier/prettier */
import { Dimensions, Platform, StyleSheet } from "react-native";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";
import {
  DateInputColor,
  HomeViewColor,
  LoginInputStyle1,
  SSNSectionColor,
  TransparentColor,
  VerticleColor,
} from "../../theme/BackgroundColor";
import Color from "../../theme/Color";
import { isLargeIphone } from "./iPhoneScreens";
import { IS_FAST_FUND, IS_HELP_FULL } from "../../utils/AppUtils";
const { height, width } = Dimensions.get("window");
const isiPhoneLarge = isLargeIphone();

export default StyleSheet.create({
  mainBody: {
    flex: 1,
    alignContent: "center",
  },
  maxlendIcon: {
    alignContent: "center",
    justifyContent: "center",
    marginTop:
      Platform.OS === "android"
        ? hp("4%")
        : isiPhoneLarge
        ? hp("10%")
        : hp("6%"),
  },
  whiteColor: {
    left: 10,
    fontSize: Platform.OS === "android" ? 18 : isiPhoneLarge ? 18 : 16,
  },
  welcomeInsideText: {
    color: Color.white,
    fontSize:
      Platform.OS === "android"
        ? hp("5%")
        : isiPhoneLarge
        ? hp("5%")
        : hp("4%"),
    alignContent: "center",
    justifyContent: "center",
  },
  loginContainer: {
    alignContent: "center",
    width: wp("90%"),
    flex: 1,
  },
  loginContainerMulti: {
    alignContent: "center",
    width: wp("90%"),
    flex: 1,
    height:
      Platform.OS === "android"
        ? Dimensions.get("window").height - hp("10%")
        : null,
  },
  SectionStyle: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    margin: hp("3%"),
  },
  LoginInputField: {
    flexDirection: "row",
    alignItems: "center",
    borderColor: Color.black,
    height: hp("4.5%"),
    marginVertical: hp("2%"),
    marginHorizontal: 10,
  },
  inputStyle: {
    flex: 1,
    color: IS_FAST_FUND || IS_HELP_FULL ? "#4D4D4D" : Color.white,
    paddingLeft: 15,
    paddingRight: 15,
    backgroundColor: "transparent",
    borderColor: LoginInputStyle1,
    borderWidth: 1,
    height: Platform.OS === "android" ? hp("6%") : hp("5%"),
  },
  forgotPwdinputStyle: {
    flex: 1,
    color: IS_FAST_FUND || IS_HELP_FULL ? "#4D4D4D" : Color.white,
    paddingLeft: 15,
    paddingRight: 15,
    backgroundColor: "transparent",
    borderColor: "transparent",
    borderWidth: 0,
    height: Platform.OS === "android" ? hp("6%") : hp("5%"),
  },
  inputStyleSSN: {
    flex: 1,
    color: IS_FAST_FUND || IS_HELP_FULL ? "#4D4D4D" : Color.white,
    paddingLeft: 15,
    paddingRight: 15,
    backgroundColor: "transparent",
    height: Platform.OS === "android" ? hp("6%") : hp("5%"),
  },
  dateInputStyle: {
    flex: 1,
    color: "#A2A2A2",
    paddingLeft: 15,
    backgroundColor: DateInputColor,
  },
  errorTextStyle: {
    color: "red",
    textAlign: "center",
    fontSize: hp("1.5%"),
    flexWrap: "wrap",
  },
  buttonStyle: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 40,
    marginLeft: "6%",
  },
  multiButtonStyle: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 40,
    marginLeft: "6%",
  },
  signInImage: {
    alignItems: "center",
    width: "73%",
    height: IS_FAST_FUND ? 50 : 60,
    shadowOpacity: 0.5,
  },
  signInText: {
    fontSize: Platform.OS === "android" ? hp("2.5%") : hp("2%"),
    paddingLeft: 15,
    alignSelf: "flex-start",
  },
  EmailTextStyle: {
    fontSize: Platform.OS === "android" ? hp("2.5%") : hp("2%"),
    paddingLeft: 15,
    alignSelf: "flex-start",
    paddingTop: 5,
  },
  textLink: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignContent: "center",
    paddingLeft:
      Platform.OS === "android"
        ? wp("13%")
        : isiPhoneLarge
        ? wp("12%")
        : wp("14%"),
    paddingRight: wp("3%"),
    paddingTop:
      Platform.OS === "android"
        ? hp("1%")
        : isiPhoneLarge
        ? hp("2%")
        : hp("2%"),
    paddingBottom:
      Platform.OS === "android" ? hp("0.5%") : isiPhoneLarge ? hp("1%") : 0,
  },
  loginFooter: {
    position: "absolute",
    bottom: 10,
    left: 0,
    right: 5,
    flex: 1,
  },

  callText: {
    flexDirection: "row",
    color: Color.white,
    alignItems: "center",
    paddingBottom: hp("3%"),
  },
  callFirstText: {
    fontSize: hp("2.2%"),
    color: Color.white,
  },
  callSecondText: {
    fontSize: hp("2%"),
    color: Color.white,
  },
  signInBiometric: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: hp("3%"),
    paddingLeft:
      Platform.OS === "android"
        ? wp("13%")
        : isiPhoneLarge
        ? wp("12%")
        : wp("14%"),
  },
  FaceIconStyle: {
    height: 25,
    width: 25,
    left: 5,
  },
  newInstallment: {
    color: Color.white,
    fontSize: hp("2.5%"),
    alignSelf: "center",
    paddingBottom: hp("0.8%"),
  },
  remebereMe: {
    color: IS_FAST_FUND || IS_HELP_FULL ? "#1F4F5E" : Color.white,
    fontSize: Platform.OS === "android" ? 16 : isiPhoneLarge ? 16 : 14,
    paddingLeft: Platform.OS === "android" ? hp("1%") : isiPhoneLarge ? 8 : 10,
  },
  forgetPassword: {
    fontSize: Platform.OS === "android" ? 14 : isiPhoneLarge ? 16 : 14,
    paddingLeft: Platform.OS === "android" ? hp("1.2%") : 0,
    textDecorationLine: "underline",
  },
  faceTextStyle: {
    fontSize: Platform.OS === "android" ? 14 : isiPhoneLarge ? 16 : 14,
    paddingLeft: Platform.OS === "android" ? hp("1%") : isiPhoneLarge ? 8 : 10,
    paddingRight: Platform.OS === "android" ? hp("1%") : isiPhoneLarge ? 8 : 10,
  },
  buttonTextStyle: {
    color: Color.white,
    paddingVertical: 10,
    fontSize: 16,
  },
  homeUserNameText: {
    color: Color.white,
    fontSize: 22,
    marginVertical: 5,
  },
  footerLinkView: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    bottom: Platform.OS === "android" ? 10 : isiPhoneLarge ? 25 : 20,
    left: 0,
    right: 0,
  },
  footerLink: {
    flexDirection: "row",
    justifyContent: "center",
    marginHorizontal: 10,
  },
  FastFundFooterLink: {
    flexDirection: "row",
    justifyContent: "center",
    marginHorizontal: 10,
    alignItems: "center",
  },
  footerInsideIcon: {
    alignItems: "center",
    paddingHorizontal: Platform.OS === "android" ? hp("1.2%") : 5,
  },
  homeView: {
    backgroundColor: HomeViewColor,
    marginBottom: 80,
  },
  homeContent: {
    marginVertical: 20,
    marginHorizontal: 20,
  },
  image: {
    width: wp("80%"),
    height: hp("10%"),
    resizeMode: "contain",
  },
  fastFundimage: {
    width: wp("90%"),
    height: hp("12%"),
    resizeMode: "contain",
  },
  LoginSSNText: {
    textAlign: "center",
    fontSize:
      Platform.OS === "android"
        ? hp("2.5%")
        : isiPhoneLarge
        ? hp("2%")
        : hp("0.5%"),
    alignSelf: "flex-start",
    paddingLeft: "5%",
    paddingTop: 5,
  },
  MaxIcon: {
    padding: 10,
    margin: 8,
    height: 20,
    width: 20,
    resizeMode: "contain",
    alignItems: "center",
  },
  MenuIconStyle: {
    marginLeft: 3,
    marginRight: 8,
    height: isiPhoneLarge ? 40 : 30,
    width: isiPhoneLarge ? 40 : 30,
    resizeMode: "contain",
    alignItems: "center",
  },
  PasswordIconStyle: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "transparent",
    borderColor: LoginInputStyle1,
    borderWidth: 1,
    marginRight: 40,
  },
  FooterIconStyle: {
    margin: 8,
    height: Platform.OS === "android" ? 25 : isiPhoneLarge ? 35 : 25,
    width: Platform.OS === "android" ? 25 : isiPhoneLarge ? 35 : 25,
    resizeMode: "contain",
    alignItems: "center",
    backgroundColor: TransparentColor,
  },
  center: { alignItems: "center" },
  centerForgotPwd: { left: 0 },

  backImage: {
    flex: 1,
    resizeMode: "cover",
  },

  // Forget Password Page styling
  forgotPasswordContainer: {
    alignContent: "center",
    marginTop: Platform.OS === "android" ? 5 : isiPhoneLarge ? 8 : 5,
    left: 5,
  },
  forgotPasswordField: {
    flexDirection: "row",
    alignItems: "center",
    borderColor: Color.black,
    height: Platform.OS === "android" ? hp("5%") : isiPhoneLarge ? 48 : 30,
    marginVertical: Platform.OS === "android" ? 10 : isiPhoneLarge ? 8 : 8,
    marginHorizontal: Platform.OS === "android" ? 0 : isiPhoneLarge ? 0 : 0,
    width: wp("90%"),
  },
  backLeft: {
    width: 19,
    height: 16,
    resizeMode: "contain",
  },
  arrowSection: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    height: 40,
    marginTop: "2%",
  },

  pwdText: {
    fontSize: Platform.OS === "android" ? hp("3.5") : isiPhoneLarge ? 22 : 18,
    margin: 2,
  },
  pwdInsideText: {
    fontSize: Platform.OS === "android" ? hp("2.2%") : hp("2%"),
    padding: 8,
    alignSelf: "center",
    marginRight: "4%",
    textAlign: "left",
  },
  emailText: {
    top: 10,
    marginBottom: Platform.OS === "android" ? 10 : isiPhoneLarge ? 8 : 5,
    fontSize: Platform.OS === "android" ? hp("2.4%") : isiPhoneLarge ? 20 : 16,
  },
  resetPadding: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
  },
  resetButtonStyle: {
    width: Platform.OS === "android" ? wp("70%") : isiPhoneLarge ? 280 : 250,
    resizeMode: "contain",
    shadowOpacity: 0.5,
  },
  queCenterForgotText: {
    alignItems: "center",
    position: "absolute",
    bottom: hp("1%"),
    left: 0,
    right: 0,
  },
  queForgotText: {
    color: Color.white,
    paddingTop: hp("3%"),
    fontSize: hp("2.2%"),
  },
  callForgotText: {
    flexDirection: "row",
    color: Color.white,
    alignItems: "center",
    paddingLeft: Platform.OS === "android" ? wp("3%") : wp("3%"),
    paddingBottom: hp("3%"),
  },
  callForgotFirstText: {
    fontSize: hp("2%"),
    color: Color.white,
  },
  callForgotSecondText: {
    fontSize: hp("2%"),
    color: Color.white,
  },
  SSNText: {
    fontSize: Platform.OS === "android" ? hp("2.4%") : isiPhoneLarge ? 20 : 16,
    alignSelf: "flex-start",
  },
  dateText: {
    fontSize: Platform.OS === "android" ? hp("2.4%") : isiPhoneLarge ? 20 : 16,
    alignSelf: "flex-start",
  },
  ssnSectionStyle: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: Platform.OS === "android" ? hp("6%") : hp("5%"),
    backgroundColor: SSNSectionColor,
    width: "85%",
  },
  datePicker: {
    width: Platform.OS === "android" ? 320 : wp("80%"),
    backgroundColor: SSNSectionColor,
    position: "absolute",
    bottom: hp("1.8%"),
  },
  callStyle: {
    alignItems: "center",
    marginVertical: 0,
    marginTop: -55,
  },
  ImageIconStyle: {
    marginRight: 10,
    width: 20,
    height: 15,
    resizeMode: "contain",
  },
  ImageEyeIconStyle: {
    marginRight: 10,
    width: 20,
    height: 15,
    resizeMode: "contain",
  },
  PwdImageIconStyle: {
    marginRight: 10,
    width: 20,
    height: 15,
  },
  PwdImageEyeIconStyle: {
    marginRight: 10,
    width: 18,
    height: 13,
    resizeMode: "contain",
  },
  CalenderIconStyle: {
    width: 25,
    height: 30,
  },
  footerText: {
    fontSize: Platform.OS === "android" ? 15 : isiPhoneLarge ? 16 : 14,
  },
  footerText1: {
    fontSize: Platform.OS === "android" ? 15 : isiPhoneLarge ? 16 : 14,
  },
  mainBodyHeadingStyle: { margin: 4 },
  mainBodyCenterTextViewStyle: {
    margin: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  mainBodyBtnStyle: { height: "15%", top: "3%" },
  mainBodyCenterTextStyle: {
    margin: 5,
    fontSize: Platform.OS === "android" ? hp("2.2%") : hp("2%"),
    textAlign: "center",
    marginHorizontal: 20,
  },
  fgtPwdText: {
    fontSize: Platform.OS === "android" ? 21 : isiPhoneLarge ? 24 : 20,
    lineHeight: 30,
  },
  divider: {
    width: width - 45,
    marginLeft: 0,
    height: height * 0.0015,
  },

  //Login Footer Styles::
  footerLinkItemStyle: {
    width: "50%",
    alignItems: "center",
    justifyContent: "center",
    height: 45,
  },

  modalText: {
    marginTop: 6,
    marginBottom: 10,
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 18,
  },
  queCenterText: {
    alignSelf: "center",
    justifyContent: "center",
  },
  queText: {
    paddingTop: hp("2%"),
    fontSize: Platform.OS === "android" ? hp("2.5%") : hp("2.5%"),
    alignSelf: "center",
  },

  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 90,
  },
  TestStyle: {
    alignSelf: "stretch",
    borderBottomWidth: 1,
    borderBottomColor: "#000",
    marginTop: 6,
    marginBottom: 8,
    opacity: 0.2,
  },

  ModalTextStyle: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  verticleLine: {
    height: "145%",
    width: 1,
    backgroundColor: VerticleColor,
    opacity: 1,
  },
  RighttextStyle: {
    color: "black",
    fontWeight: "bold",
    textAlign: "center",
    marginLeft: 66,
    fontSize: 18,
  },
  LefttextStyle: {
    color: "black",
    fontWeight: "bold",
    textAlign: "center",
    marginRight: 36,
    fontSize: 18,
  },
  modalView: {
    margin: 10,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 8,
    paddingBottom: 0,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    height: 100,
    width: 280,
    borderColor: "#d3d3d3",
    borderWidth: 1,
  },

  newInstallmentView: {
    alignSelf: "center",
    justifyContent: "center",
    paddingVertical: Platform.OS === "android" ? hp("1.2%") : 10,
  },
});
