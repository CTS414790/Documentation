/* eslint-disable prettier/prettier */
import { StyleSheet } from "react-native";
import {VerticleColor, WhiteColor,CallModalBG} from "../../theme/BackgroundColor";
export default StyleSheet.create({
  TestStyle: {
    alignSelf: "stretch",
    borderBottomWidth: 1,
    borderBottomColor: "#000",
    marginTop: 6,
    marginBottom: 8,
    opacity: 0.2,
  },
  modalView: {
    margin: 10,
    backgroundColor: CallModalBG,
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
    borderColor:'black',
    borderWidth:0.3
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
  modalText: {
    marginTop: 6,
    marginBottom: 10,
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 18,
  },
  divider: {
    borderBottomColor: "black",
    borderBottomWidth: 2,
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 90,
    
  },
  LefttextStyle: {
    color: "#000",
    fontWeight: "bold",
    textAlign: "center",
    marginRight: 36,
    fontSize: 18,
  },
  ModalTextStyle: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  RighttextStyle: {
    color: "#000",
    fontWeight: "bold",
    textAlign: "center",
    marginLeft: 66,
    fontSize: 18,
    marginBottom: 10,
  },
  verticleLine: {
    height: "100%",
    width: 1,
    backgroundColor: VerticleColor,
    opacity: 1,
  },
});
