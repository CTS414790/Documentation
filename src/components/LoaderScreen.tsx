import React, { useContext, FC } from "react";
import {
  Dimensions,
  Image,
  ImageBackground,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from "react-native";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import ProgressBar from "./ProgressBar";
import { ImageContext } from "../containers/context/context";
import { IS_MAX_LEND } from "../utils/AppUtils";
import { isLargeIphone } from "../containers/styles/iPhoneScreens";
import TextComponent from "../containers/Screens/CustomComponents/TextComponent";

const isiPhoneLarge = isLargeIphone();

const LoaderScreen: FC = () => {
  const imageData = useContext(ImageContext);

  return (
    <ImageBackground source={imageData.assets.LoginBG} style={styles.backImage}>
      {Platform.OS === "android" && (
        <SafeAreaView>
          <StatusBar translucent backgroundColor="transparent" />
        </SafeAreaView>
      )}

      <View style={{ height: "100%" }}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.center}
        >
          <View style={styles.maxIcon}>
            <Image
              source={imageData.assets.ML_logo_white}
              style={styles.image}
              alt="ML_logo_white"
            />
          </View>
          <TextComponent
            content="welcome"
            color="colorTheme.loaderWelcome"
            fontWeight="500"
            fontStyle="normal"
            style={styles.welcomeInsideText}
          />

          <View style={styles.loadingText}>
            <TextComponent
              content="loading"
              color="colorTheme.loaderWelcome"
              fontFamily="fontBrand.loading"
              fontWeight="600"
              fontStyle="normal"
              style={styles.loadingInsideText}
            />
          </View>
          <ProgressBar />
        </ScrollView>
      </View>
    </ImageBackground>
  );
};

export default LoaderScreen;

const styles = StyleSheet.create({
  backImage: {
    flex: 1,
    resizeMode: "cover",
  },
  center: { alignItems: "center" },
  image: {
    width:
      Platform.OS === "ios"
        ? Dimensions.get("window").width - 100
        : Dimensions.get("window").width - 75,
    height: Platform.OS === "ios" ? (IS_MAX_LEND ? "50%" : "70%") : 130,
    margin: Platform.OS === "android" ? 2 : isiPhoneLarge ? 8 : 2,
    resizeMode: "contain",
  },
  maxIcon: {
    alignContent: "center",
    justifyContent: "center",
    marginTop:
      Platform.OS === "android"
        ? hp("26%")
        : isiPhoneLarge
        ? hp("25%")
        : hp("25%"),
  },
  welcomeInsideText: {
    fontSize: 30,
    alignSelf: "center",
    paddingTop: 50,
  },
  loadingInsideText: {
    fontSize: 20,
    alignSelf: "center",
  },
  loadingText: {
    justifyContent: "center",
    marginTop:
      Platform.OS === "android"
        ? hp("10%")
        : isiPhoneLarge
        ? hp("15%")
        : hp("15%"),
  },
});
