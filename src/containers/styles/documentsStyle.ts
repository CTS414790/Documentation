/* eslint-disable prettier/prettier */
import { StyleSheet } from "react-native";
export default StyleSheet.create({
  MainStyle: {
    marginLeft: 20,
    marginRight: 12,
    flex: 1,
  },
  backImage: {
    flex: 1,
    resizeMode: "cover",
  },
  noNetworkBackImage: {
    flex: 1,
    resizeMode: "cover",
  },
  centerAlignment: {
    justifyContent: "center",
    alignItems: "center",
  },
  flexStartAlignment: {
    justifyContent: "center",
    alignItems: "flex-start",
  },

  NextHeadingStyle: {
    fontSize: 22,
    marginBottom: 1,
    lineHeight: 30,
  },

  NextStyle: {
    marginTop: 8,
    marginBottom: 8,
    fontSize: 16,
  },
});
