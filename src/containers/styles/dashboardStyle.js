/* eslint-disable prettier/prettier */
import { StyleSheet } from "react-native";
import { ButtonOpenColor, ButtonCloseColor } from "../../theme/BackgroundColor";
export default StyleSheet.create({
  headerStyle: {
    marginTop: 8,
    fontSize: 16,
  },

  PayHeaderimage: {
    marginLeft: -60,
    marginRight: 100,
  },
  TopStyle: {
    flex: 1,
    justifyContent: "flex-start",
    flexDirection: "row",
    marginTop: 10,
  },
  Rewardimage: {
    marginRight: 18,
  },
  NotificationStyle: {
    marginTop: 2.5,
    marginLeft: 190,
  },
  Headerimage: {
    marginRight: 180,
    marginTop: 5,
    fontSize: 18,
  },
  sectionContainer: {
    marginTop: 32,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "600",
  },
  sectionDescription: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: "400",
  },
  highlight: {
    fontWeight: "700",
  },
  
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  buttonOpen: {
    backgroundColor: ButtonOpenColor,
  },
  buttonClose: {
    backgroundColor: ButtonCloseColor,
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },

  divider: {
    borderBottomColor: "black",
    borderBottomWidth: 2,
  },
});
