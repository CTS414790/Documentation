import { HStack, Stack, Text } from "native-base";
import React, { FC, useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Alert,
  Image,
  ImageBackground,
  Linking,
  TouchableOpacity,
  View,
} from "react-native";
import SecureStorage from "react-native-encrypted-storage";
import { useDispatch } from "react-redux";
import { version } from "../../../package.json";
import Welcome from "../../components/Welcome";
import { ImageContext } from "../../containers/context/context";
import { STORED_PAGE_STATE } from "../../store/actions/home/types";
import { LOGOUT_USER } from "../../store/actions/login/types";
import {
  appPreferanceColor,
  appPreferanceColorDeAct,
} from "../../theme/BackgroundColor";
import {
  privacyPolicyFastFund,
  privacyPolicyLevelUp,
  privacyPolicyMaxlend,
  privacyPolicyHelpful,
} from "../../url_constants/serviceURL";
import styles from "../styles/appPreferencesStyle";
import { useNavigation } from "@react-navigation/native";
import { IS_FAST_FUND, IS_LEVEL_UP, IS_MAX_LEND } from "../../utils/AppUtils";
import DividerComponent from "../../containers/Payment/Components/DividerComponent";
import HeadertitleComponent from "../../containers/Payment/Components/HeaderTitleComponent";
import { MenuNavigationProp, BiometryType } from "./Utils/types";
import TriStateToggleSwitch from "../../components/TriStateToggleSwitch";

const AppPreferences: FC = () => {
  const { t } = useTranslation();
  const { assets: imageData } = useContext(ImageContext);
  const dispatch = useDispatch();
  const navigation = useNavigation<MenuNavigationProp>();

  const [isEnabledResetApp, setIsEnabledResetApp] = useState(false);
  const [isEnabledTurnOffFace, setIsEnabledTurnOffFace] = useState(false);
  const [biometryType, setBiometryType] = useState<BiometryType>("");

  useEffect(() => {
    const initializeBiometricSettings = async () => {
      try {
        const [typeOfBio, turnOffFaceId] = await Promise.all([
          SecureStorage.getItem("BiometryType"),
          SecureStorage.getItem("turnOffFaceId"),
        ]);

        setBiometryType((typeOfBio as BiometryType) || "");
        setIsEnabledTurnOffFace(turnOffFaceId === "true");
      } catch (error) {
        console.error("Error initializing biometric settings:", error);
      }
    };

    initializeBiometricSettings();
  }, []);

  const handleResetAppToggle = (value: boolean) => {
    setIsEnabledResetApp(value);
    if (value) {
      showResetConfirmation();
    }
  };

  const showResetConfirmation = () => {
    Alert.alert(
      t("resetAppConfirmationTitle"),
      t("resetAppConfirmationMessage"),
      [
        {
          text: "Cancel",
          onPress: () => setIsEnabledResetApp(false),
          style: "cancel",
        },
        {
          text: "Yes",
          onPress: resetAppData,
          style: "destructive",
        },
      ]
    );
  };

  const resetAppData = async () => {
    try {
      await SecureStorage.clear();
      dispatch({ type: LOGOUT_USER, payload: {} });
    } catch (error) {
      console.error("Error resetting app data:", error);
      setIsEnabledResetApp(false);
    }
  };

  const handleBiometricToggle = async (value: boolean) => {
    setIsEnabledTurnOffFace(value);
    if (value) {
      showBiometricDisableConfirmation();
    } else {
      await Promise.all([
        SecureStorage.setItem("biometricSignIn", "true"),
        SecureStorage.setItem("turnOffFaceId", "false"),
      ]);
    }
  };

  const showBiometricDisableConfirmation = () => {
    const titleKey =
      biometryType === "FaceID"
        ? t("disableFaceIdTitle")
        : biometryType === "TouchID"
        ? t("disableTouchIdTitle")
        : t("disableFingerprintTitle");

    Alert.alert(t(titleKey), "", [
      {
        text: t("no"),
        onPress: reenableBiometrics,
        style: "cancel",
      },
      {
        text: t("yes"),
        onPress: disableBiometrics,
        style: "destructive",
      },
    ]);
  };

  const reenableBiometrics = async () => {
    setIsEnabledTurnOffFace(false);
    await SecureStorage.setItem("turnOffFaceId", "false");
  };

  const disableBiometrics = async () => {
    await Promise.all([
      SecureStorage.setItem("turnOffFaceId", "true"),
      SecureStorage.setItem("biometricSignIn", "false"),
    ]);
  };

  const navigateToMenu = () => {
    navigation.goBack();
    dispatch({ type: STORED_PAGE_STATE, payload: { storedPageState: "Menu" } });
  };

  const getPrivacyPolicyUrl = () => {
    if (IS_MAX_LEND) return privacyPolicyMaxlend;
    if (IS_LEVEL_UP) return privacyPolicyLevelUp;
    if (IS_FAST_FUND) return privacyPolicyFastFund;
    else return privacyPolicyHelpful;
  };

  const getBiometricIcon = () => {
    const icons = {
      FaceID: imageData.face_id_icon,
      TouchID: imageData.fingerPrintIcon,
      Fingerprint: imageData.fingerPrintIcon,
    };
    return biometryType ? icons[biometryType] : null;
  };

  const getBiometricTitleKey = () => {
    const titleKeys = {
      FaceID: "TurnOffFaceID",
      TouchID: "TurnOffTouchID",
      Fingerprint: "TurnOffFingerID",
    };
    return biometryType ? titleKeys[biometryType] : "";
  };

  return (
    <ImageBackground source={imageData.AppBG} style={styles.backImage}>
      <Welcome />

      <View style={{ top: 20, marginLeft: 20, marginRight: 12, flex: 1 }}>
        <HeadertitleComponent
          title={"AppPreferences"}
          goBack={navigateToMenu}
        />

        {/* Content Area */}
        <View style={{ flex: 1 }}>
          {/* Biometric Settings */}
          <View style={styles.settingsRow}>
            <HStack space={3}>
              {biometryType && (
                <>
                  <Image
                    source={getBiometricIcon()}
                    style={styles.menuImageIcon}
                  />
                  <Stack>
                    <Text
                      style={styles.headerText}
                      fontStyle="normal"
                      fontWeight="700"
                      fontFamily="fontBrand.appPrferenceTurnOff"
                      color="colorTheme.appPreferenceSubColor"
                    >
                      {t(getBiometricTitleKey())}
                    </Text>
                    <Text
                      style={styles.subHeaderText}
                      fontStyle="normal"
                      fontWeight="400"
                      fontFamily="fontBrand.appPrferenceSignDelete"
                      color="colorTheme.appPreferenceSubTitle"
                    >
                      {t("LogInWith")}
                    </Text>
                  </Stack>
                </>
              )}
            </HStack>
            <TriStateToggleSwitch
              barHeight={30}
              switchWidth={30}
              switchHeight={30}
              value={isEnabledTurnOffFace}
              backgroundActive={appPreferanceColor}
              backgroundInactive={appPreferanceColorDeAct}
              onValueChange={handleBiometricToggle}
            />
          </View>

          <DividerComponent />

          {/* Reset App Settings */}
          <View style={styles.settingsRow}>
            <HStack space={3}>
              <Image source={imageData.reset} style={styles.resetImageIcon} />
              <Stack>
                <Text
                  style={styles.headerText}
                  fontStyle="normal"
                  fontWeight="700"
                  fontFamily="fontBrand.appPrferenceResetApp"
                  color="colorTheme.appPreferenceSubColor"
                >
                  {t("ResetApp")}
                </Text>
                <Text
                  style={styles.subHeaderText}
                  fontStyle="normal"
                  fontWeight="400"
                  fontFamily="fontBrand.appPrferenceSignDelete"
                  color="colorTheme.appPreferenceSubTitle"
                >
                  {t("DeleteUserData")}
                </Text>
              </Stack>
            </HStack>

            <TriStateToggleSwitch
              barHeight={30}
              switchWidth={30}
              switchHeight={30}
              value={isEnabledResetApp}
              backgroundActive={appPreferanceColor}
              backgroundInactive={appPreferanceColorDeAct}
              onValueChange={handleResetAppToggle}
            />
          </View>
        </View>

        {/* Footer - flexbox pushes this down */}
        <View style={styles.footerStyle}>
          <DividerComponent opacity={0.5} />
          <TouchableOpacity
            onPress={() => Linking.openURL(getPrivacyPolicyUrl())}
            accessibilityRole="link"
            accessibilityLabel={t("PrivacyPolicy")}
          >
            <Text
              mt={4}
              style={styles.policyText}
              fontWeight="400"
              fontStyle="normal"
              fontFamily="fontBrand.appPrferencePrivacy"
              color="colorTheme.appPreferenceSubTitle"
            >
              {t("PrivacyPolicy")}
            </Text>
          </TouchableOpacity>

          <DividerComponent opacity={0.5} />
          <Text
            style={styles.versionText}
            fontWeight="400"
            fontStyle="normal"
            fontFamily="fontBrand.appPrferenceVersion"
            color="colorTheme.appPreferenceSubTitle"
          >
            {t("Version")} {version}
          </Text>
        </View>
      </View>
    </ImageBackground>
  );
};

export default AppPreferences;
