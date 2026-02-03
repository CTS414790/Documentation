/* eslint-disable prettier/prettier */
import { Dimensions, Platform, StyleSheet } from "react-native";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP,
} from "react-native-responsive-screen";
import {
  InputColor,
  LoginInputStyle,
  TransparentColor,
  modalViewBackColor,
  preferenceText,
} from "../../theme/BackgroundColor";
import DeviceInfo from "react-native-device-info";
import { helpFulBundleId } from "../../utils/constant";
import { isIphoneX, isIphone14pro } from "./iPhoneStyles";
import { stayInformColor } from "../../theme/BackgroundColor";
const isiPhoneLarge = isIphoneX();
const isIphone14Device = isIphone14pro();

const bundleIds = DeviceInfo.getBundleId();
export default StyleSheet.create({
  backImage: {
    flex: 1,
    resizeMode: "cover",
  },
  noNetworkBackImage: {
    flex: 1,
    resizeMode: "cover",
  },
  centerAlign: {
    justifyContent: "center",
    alignItems: "center",
  },
  font14: {
    fontSize: 14,
  },
  font16: {
    fontSize: 16,
  },
  headingTextStyle: {
    fontSize: 24,
    paddingTop: 10,
  },
  subHeadingTextStyle: {
    fontSize: 16,
    paddingVertical: 8,
  },
  headerOuterView: {
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  userInputText: {
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 8,
    color: "white",
  },
  alignmentRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    flex: 1,
  },

  checkboxContainer: {
    borderWidth: 1,
    borderColor: "#4d4d4d",
    height: 20,
    width: 20,
  },
  checkboxSize: {
    height: 20,
    width: 20,
  },
  toggleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flex: 1,
  },
  arrowIcon: {
    width: 10,
    height: 10,
    marginLeft: 5,
  },
  stayInformedButtonContent: {
    height: 30,
    right: 5,
    paddingLeft: 10,
    paddingRight: 10,
    alignSelf: "center",
    justifyContent: "center",
    backgroundColor: stayInformColor,
    borderRadius: 25,
  },
  maxlendButtonText: {
    transform: [{ rotateY: "-25deg" }, { rotateX: "-25deg" }],
  },
  maxlendButton: {
    transform: [{ skewX: "0deg" }, { rotateY: "-20deg" }, { rotateX: "30deg" }],
  },
  fastFundButton: {
    borderRadius: 0,
  },
  optOutButton: {
    height: 30,
    top: 0,
    flexDirection: "row",
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
  },
  optOutButtonContent: {
    height: 25,
    flexDirection: "row",
    paddingLeft: 10,
    paddingRight: 10,
    alignSelf: "center",
    alignItems: "center",
  },

  crossIcon: {
    resizeMode: "contain",
    right: 5,
  },

  consentText: {
    fontSize: 14,
    fontStyle: "italic",
    paddingHorizontal: 16,
    marginBottom: 16,
  },

  switchSelectorStyle: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: 100,
  },
  textSwitch: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#E6E6E6",
    textTransform: "uppercase",
  },
  agreementStyle: {
    fontSize: 12,
    lineHeight: 18,
  },
  termsText: {
    fontSize: 15,
    lineHeight: 18,
  },
  phoneNumbersContainer: {
    flexDirection: "row",
    marginTop: 8,
  },
  phoneNumbersColumn: {
    flexDirection: "column",
    marginVertical: 5,
  },

  internetTextStyle: {
    fontSize: 18,
    fontWeight: "bold",
    marginRight: 15,
    marginLeft: 15,
  },
  inputStyleView: {
    flexDirection: "row",
    alignItems: "center",
    paddingBottom: 20,
  },
  emailinputStyle: {
    color: preferenceText,
    flex: 1,
    paddingLeft: 15,
    paddingRight: 15,
    backgroundColor: "transparent",
    borderColor: LoginInputStyle,
    borderWidth: 1,
    height: Platform.OS === "android" ? hp("6%") : hp("5%"),
  },
  toggleHdrTxt: {
    flex: 1,
    flexDirection: "row",
    paddingVertical: 5,
  },
  hyperLink: {
    textDecorationLine: "underline",
    fontSize: 15,
  },
  mainCell: {
    top: 5,
    fontSize: 15,
  },
  emailRow: {
    flex: 1,
    height: 90,
  },
  row: {
    flex: 1,
    flexDirection: "row",
    paddingTop: 10,
  },
  col: {
    flex: 1,
    flexDirection: "column",
  },
  backLeft: {
    marginLeft: 10,
    width: 10,
    height: 10,
    marginTop: 6,
  },
  rowFlex2: {
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap",
  },
  rowFlex3: {
    flex: 3,
    flexDirection: "row",
    flexWrap: "wrap",
    top: 1,
  },
  rowFlex: {
    flex: 3,
    flexDirection: "column",
    flexWrap: "wrap",
  },
  blackView: {
    opacity: 1,
    padding: 8,
  },
  mainView: {
    marginVertical: 15,
    marginHorizontal: 20,
  },
  scrollView: {
    marginTop:
      Platform.OS === "android"
        ? hp("9.5%")
        : isIphone14Device
        ? hp("11%")
        : isiPhoneLarge
        ? hp("8%")
        : hp("8.5%"),
  },
  saveStyle: {
    resizeMode: "contain",
    width: widthPercentageToDP("90%"),
  },
  rewardsImage: {
    width: 12,
    height: 20,
    top: 2,
  },
  header1ViewStyle: {
    marginVertical: 15,
    marginHorizontal: 10,
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
  },
  Header1Text: {
    left: 15,
    fontSize:
      Platform.OS === "android"
        ? 26.5
        : isIphone14Device
        ? 28
        : isiPhoneLarge
        ? 28
        : 24.5,
    marginTop: 3,
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalView: {
    flex: 0.7,
    margin: 25,
    backgroundColor: modalViewBackColor,
    borderRadius: 20,
    padding: 30,
    width: "95%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  ActivityIndicatorStyle: {
    flex: 1,
    justifyContent: "center",
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  buttonClose: {
    flexDirection: "row",
    alignSelf: "flex-end",
  },
  textStyle: {
    justifyContent: "flex-end",
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
  modalText: {
    marginBottom: 15,
    textAlign: "center",
  },
  header2ViewStyle: {
    marginTop: 10,
    paddingHorizontal: 2,
    justifyContent: "center",
    alignContent: "center",
  },
  Header2Text: {
    fontSize: 18,
    textAlign: "center",
  },
  header3ViewStyle: {
    paddingTop: 10,
    width: "100%",
  },
  Header3Text: {
    fontSize: 14,
    paddingHorizontal: 2,
    textAlign: "center",
  },
  Header4Text: {
    paddingTop: 10,
    fontSize: 18,
    paddingHorizontal: 40,
    paddingBottom: 2,
    textAlign: "center",
  },
  HeaderBold: {
    marginTop: 10,
    fontSize: 25,
    fontWeight: "bold",
    alignSelf: "center",
    padding: 10,
  },
  smallToggleText: {
    fontSize: 18,
    paddingTop: 6,
    paddingLeft: 20,
  },

  titleText1: {
    fontSize: 24,
    paddingBottom: 10,
    paddingTop: 10,
  },
  subTitle: {
    fontSize: 18,
    alignContent: "center",
    justifyContent: "center",
    paddingTop: 10,
    paddingBottom: 10,
  },
  subTitleSection: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  inputStyle: {
    flex: 1,
    opacity: 0.5,
    paddingLeft: 15,
    paddingRight: 15,
    backgroundColor: InputColor,
    marginVertical: 10,
    height: 50,
    fontSize: 16,
  },
  pencilStyle: {
    position: "absolute",
    marginLeft: Dimensions.get("window").width - 70,
    height: 20,
    width: 20,
  },
  closeStyle: {
    flex: 1,
    flexDirection: "row",
    alignSelf: "flex-start",
  },
  agreementBoxStyle: {
    flexDirection: "row",
    opacity: 1,
    paddingRight: 0,
  },
  agreementStyle: {
    flex: 9,
    paddingTop: 5,
  },
  descriptionText1: {
    fontSize: 15,
    paddingBottom: 10,
    paddingRight: 30,
  },
  frequencyText: {
    fontSize: 14,
    fontStyle: "italic",
    marginTop: 8,
    textAlign: "center",
  },
  termsText: {
    fontSize: 16,
    fontStyle: "italic",
  },
  saveButtonStyle1: {
    paddingBottom: 10,
    marginLeft: 15,
    marginRight: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  saveButtonStyle2: {
    alignItems: "center",
    marginTop: 20,
    marginBottom: 130,
  },
  switchSelectorStyle: {
    flexDirection: "row",
    width: "32%",
    justifyContent: "space-evenly",
    alignItems: "center",
    alignSelf: "flex-start",
    top:
      bundleIds === helpFulBundleId
        ? Platform.OS === "android"
          ? 8
          : 8
        : Platform.OS === "android"
        ? 8
        : 6,
  },
  alertheaderText: {
    fontSize:
      Platform.OS === "android"
        ? hp("3.5%")
        : isiPhoneLarge
        ? hp("3%")
        : hp("3%"),
    textAlign: "center",
    paddingTop: 12,
  },
  alertBodyText: {
    fontSize:
      Platform.OS === "android"
        ? hp("2.1%")
        : isiPhoneLarge
        ? hp("2.3%")
        : hp("2%"), // 18
    textAlign: "center",
  },
  callNowButton: {
    backgroundColor: TransparentColor,
    borderRadius: 0,
    alignSelf: "center",
  },
  callNowButtonText: {
    textDecorationLine: "underline",
    fontSize:
      Platform.OS === "android"
        ? hp("2.5%")
        : isiPhoneLarge
        ? hp("2.5%")
        : hp("2%"), // 16
  },
  stayInformed: {
    width: 190,
    height: 45,
    right: 5,
    justifyContent: "center",
    alignSelf: "center",
  },
  stayInformedInner: {
    width: 190,
    height: 45,
    borderRadius: 30,
    borderWidth: 1,
    padding: 10,
    justifyContent: "center",
    alignSelf: "center",
    top: 10,
  },
  text: {
    textAlign: "center",
  },
  optMeOut: {
    width: 100,
    height: 45,
    justifyContent: "center",
    alignSelf: "center",
  },
  optMeOutInner: {
    width: 100,
    height: 45,
    justifyContent: "center",
    alignSelf: "center",
    alignItems: "center",
    top: 10,
  },
  triSwitch: {
    flexDirection: "row",
    width: "32%",
    justifyContent: "space-evenly",
    alignItems: "center",
    alignSelf: "flex-start",
    top: bundleIds === helpFulBundleId ? 8 : 5,
  },
});
