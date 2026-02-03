/* eslint-disable prettier/prettier */
import { Center, Text, View } from "native-base";
import React, { useState, useContext } from "react";
import { useTranslation } from "react-i18next";
import {
  Image,
  ImageBackground,
  Linking,
  Pressable,
  TouchableOpacity,
} from "react-native";
import { ImageContext } from "../../containers/context/context";
import styles from "../styles/loginStyles";
import LoginFooter from "./LoginFooter";
import {
  fastFundResetPassWebView,
  levelUpResetPassWebView,
  maxlendResetPassWebView,
  helpFulResetPassWebView,
  maxlendResetPassWebViewQA,
} from "../../url_constants/serviceURL";
import ActivePaymentButton from "../../components/ActivePaymentButton";
import { useNavigation } from "@react-navigation/native";
import { env } from "../../config";
import { IS_FAST_FUND, IS_LEVEL_UP, IS_MAX_LEND } from "../../utils/AppUtils";
import { AuthNavigationProp } from "../../containers/Screens/Utils/types";
import { SafeAreaView } from "react-native-safe-area-context";
import DividerComponent from "../Payment/Components/DividerComponent";

const ForgetPassword: React.FC = () => {
  const { t } = useTranslation();
  const [btnName] = useState("RESET MY PASSWORD");
  const imageData = useContext(ImageContext);
  const navigation = useNavigation<AuthNavigationProp>();

  const getResetUrl = (): string => {
    if (IS_MAX_LEND) {
      if (env.name !== "RELEASE") {
        return maxlendResetPassWebViewQA;
      }
      return maxlendResetPassWebView;
    }
    if (IS_LEVEL_UP) return levelUpResetPassWebView;
    if (IS_FAST_FUND) return fastFundResetPassWebView;
    return helpFulResetPassWebView;
  };

  return (
    <ImageBackground
      alt="LoginBG"
      source={imageData.assets.LoginBG}
      style={styles.backImage}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <Pressable onPress={() => navigation.goBack()}>
          <View style={styles.arrowSection}>
            <Image
              alt="ChevronLeftIcon"
              source={imageData.assets.ChevronLeftIcon}
              style={styles.backLeft}
            />
            <Text
              style={styles.whiteColor}
              color="colorTheme.backToSignIn"
              fontFamily="fontBrand.forgotPwdBackTitle"
              fontStyle="normal"
              fontWeight="500"
            >
              {t("backLogin")}
            </Text>
          </View>
        </Pressable>

        {/* UI Section */}
        <Center style={{ flex: 0.8 }}>
          <Text
            style={styles.fgtPwdText}
            fontFamily="fontBrand.forgotPwdTitle"
            fontStyle="normal"
            fontWeight="700"
            color="colorTheme.loginSignInTitle"
          >
            {t("forgotPWD")}
          </Text>

          <DividerComponent width={"94%"} />

          <Text
            style={styles.mainBodyCenterTextStyle}
            fontFamily="fontBrand.forgotPwdSubTitle"
            fontStyle="normal"
            fontWeight="300"
            color="colorTheme.forgotPwdText"
          >
            {t("forgotPWDText")}
          </Text>
          <TouchableOpacity
            style={styles.resetPadding}
            activeOpacity={0.5}
            onPress={() => Linking.openURL(getResetUrl())}
          >
            <ActivePaymentButton fromParent={btnName} />
          </TouchableOpacity>
        </Center>

        <View style={styles.loginFooter}>
          <LoginFooter />
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
};

export default ForgetPassword;
