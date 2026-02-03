/* eslint-disable prettier/prettier */
import { StyleSheet } from "react-native";
import { LoginInputStyle } from "../../theme/BackgroundColor";
import { isLargeIphone } from "./iPhoneScreens";

const isiPhoneLarge = isLargeIphone();

export default StyleSheet.create({
  backImage: {
    flex: 1,
  },
  noNetworkBackImage: {
    flex: 1,
    resizeMode: "cover",
  },
  header2ViewStyle: {
    marginTop: 10,
    marginBottom: 15,
  },
  HeaderText2: {
    fontSize: isiPhoneLarge ? 18 : 16,
    paddingTop: 3,
    textAlign: "center",
  },
  HeaderText3: {
    paddingHorizontal: 30,
    fontSize: isiPhoneLarge ? 17 : 15,
    textAlign: "center",
    fontWeight: "700",
    paddingTop: 5,
  },
  HeaderText4: {
    fontSize: isiPhoneLarge ? 24 : 22,
    paddingTop: 5,
  },
  messageStyle: {
    marginTop: 25,
    marginBottom: 25,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: isiPhoneLarge ? 18 : 16,
  },
  inputStyle: {
    flex: 1,
    opacity: 1,
    paddingLeft: 15,
    paddingRight: 15,
    backgroundColor: "transparent",
    borderColor: LoginInputStyle,
    borderWidth: 1,
    marginVertical: 10,
    height: 45,
  },
  CommentinputStyle: {
    flex: 1,
    opacity: 1,
    paddingLeft: 15,
    paddingRight: 15,
    backgroundColor: "transparent",
    borderColor: LoginInputStyle,
    borderWidth: 1,
    marginVertical: 10,
    height: 170,
  },
  selectionView: {
    flex: 1,
    marginVertical: 10,
  },
  inputStyleDropDown: {
    flex: 1,
    height: 45,
  },
  sendButtonStyle: {
    alignItems: "center",
    marginTop: 20,
    marginBottom: 150,
  },
});
