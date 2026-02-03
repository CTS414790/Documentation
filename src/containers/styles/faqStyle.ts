/* eslint-disable prettier/prettier */
import { StyleSheet } from "react-native";
export default StyleSheet.create({
  backImage: {
    flex: 1,
    resizeMode: "cover",
  },
  noNetworkBackImage: {
    flex: 1,
    resizeMode: "cover",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  webView: {
    flex: 1,
    width: "100%",
    minHeight: 600,
  },
});
