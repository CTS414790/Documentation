import React, { FC, useContext, useRef } from "react";
import {
  ImageBackground,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
  StatusBar,
  TouchableOpacity,
  TextInput as RNTextInput,
} from "react-native";
import {
  Box,
  ScrollView,
  Text,
  Image,
  View,
  HStack,
  Checkbox,
} from "native-base";
import LoginFooter from "./LoginFooter";
import DeactivePaymentButton from "../../components/DeactivePaymentButton";
import ActivePaymentButton from "../../components/ActivePaymentButton";
import { useTranslation } from "react-i18next";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from "react-redux";
import { ImageContext } from "../context/context";
import ModalView from "../Screens/ModalView";
import styles from "../styles/loginStyles";
import { LoginScreenState } from "./LoginTypes";
import { IS_FAST_FUND, IS_HELP_FULL } from "../../utils/AppUtils";
import { AuthNavigationProp } from "containers/Screens/Utils/types";
import { SafeAreaView } from "react-native-safe-area-context";
import AlertWithLink from "../../components/AlertWithLink";

interface LoginScreenProps {
  state: LoginScreenState;
  updateState: (updates: Partial<LoginScreenState>) => void;
  validateUserEmail: (email: string) => void;
  onFocusEmailValidate: () => void;
  rememberMe: (checked: boolean) => void;
  biometricSignIn: (checked: boolean) => void;
  handleBiometricAuthentication: () => void;
  handleLogin: () => void;
}

const LoginScreenUI: FC<LoginScreenProps> = ({
  state,
  validateUserEmail,
  onFocusEmailValidate,
  rememberMe,
  biometricSignIn,
  handleBiometricAuthentication,
  handleLogin,
  updateState,
}) => {
  const {
    btnName,
    errortext,
    disabledUserEmail,
    disabledRememberMe,
    checkRememberMe,
    checkBiometricSignIn,
    biometryType,
    userEmail,
    userPassword,
    enablePassword,
    enableSSN,
    userSSN,
    modalVisible,
    showDynamicAlert,
  } = state;
  const passwordInputRef = useRef<RNTextInput>(null);
  const { t } = useTranslation();
  const navigation = useNavigation<AuthNavigationProp>();
  const imageData = useContext(ImageContext);
  const { userReducer } = useSelector((state: any) => state);

  return (
    <ImageBackground
      alt="LoginBG"
      source={imageData.assets.LoginBG}
      style={styles.backImage}
    >
      {Platform.OS === "android" && (
        <SafeAreaView>
          <StatusBar
            translucent
            backgroundColor="transparent"
            barStyle={
              IS_HELP_FULL || IS_FAST_FUND ? "dark-content" : "light-content"
            }
          />
        </SafeAreaView>
      )}

      <View style={styles.mainBody}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.center}
        >
          <View style={styles.maxlendIcon}>
            <Image
              alt="ML_logo_login"
              source={imageData.assets.ML_logo_login}
              style={IS_FAST_FUND ? styles.fastFundimage : styles.image}
            />
          </View>

          <View
            style={
              userReducer.userdetails.multiUser
                ? styles.loginContainerMulti
                : styles.loginContainer
            }
          >
            <KeyboardAvoidingView enabled>
              <View style={styles.SectionStyle}></View>

              <Text
                style={styles.signInText}
                color="colorTheme.loginSignInTitle"
                fontFamily="fontBrand.loginSignInTitle"
                fontWeight="700"
                fontStyle="normal"
              >
                {t("logIn")}
              </Text>

              <Box>
                <Text
                  style={styles.EmailTextStyle}
                  color="colorTheme.loginSubTitle"
                  fontFamily="fontBrand.loginSubTitle"
                  fontWeight="500"
                  fontStyle="normal"
                >
                  {t("email")}
                </Text>

                <View style={styles.LoginInputField}>
                  <Image
                    alt="Email_user_icon"
                    source={imageData.assets.Email_user_icon}
                    style={styles.MenuIconStyle}
                  />
                  <RNTextInput
                    style={styles.inputStyle}
                    onChangeText={validateUserEmail}
                    value={userEmail}
                    placeholder="name@example.com"
                    placeholderTextColor={
                      IS_FAST_FUND ? "#000" : IS_HELP_FULL ? "#4D4D4D" : "#fff"
                    }
                    autoCapitalize="none"
                    keyboardType="email-address"
                    returnKeyType="next"
                    editable={!disabledUserEmail}
                    onSubmitEditing={() => passwordInputRef.current?.focus()}
                    clearButtonMode="always"
                    underlineColorAndroid="#f000"
                    onBlur={onFocusEmailValidate}
                    selectionColor={IS_FAST_FUND ? "#4D4D4D" : "white"}
                  />
                </View>
              </Box>
              <Box>
                <Text
                  style={styles.EmailTextStyle}
                  color="colorTheme.loginSubTitle"
                  fontFamily="fontBrand.loginSubTitle"
                  fontWeight="500"
                  fontStyle="normal"
                >
                  {t("Password")}
                </Text>

                <View style={styles.LoginInputField}>
                  <Image
                    alt="password_lock_icon"
                    source={imageData.assets.password_lock_icon}
                    style={styles.MenuIconStyle}
                  />

                  <View style={styles.PasswordIconStyle}>
                    <RNTextInput
                      style={styles.forgotPwdinputStyle}
                      onChangeText={(text) =>
                        updateState({ userPassword: text })
                      }
                      keyboardType="default"
                      ref={passwordInputRef}
                      autoCapitalize="none"
                      onSubmitEditing={Keyboard.dismiss}
                      clearButtonMode="always"
                      value={userPassword}
                      secureTextEntry={enablePassword}
                      underlineColorAndroid="#f000"
                      returnKeyType="next"
                      selectionColor={IS_FAST_FUND ? "#4D4D4D" : "white"}
                    />

                    <TouchableOpacity
                      onPress={() => {
                        updateState({ enablePassword: !state.enablePassword });
                      }}
                    >
                      {enablePassword ? (
                        <Image
                          alt="eye_icon_off"
                          style={styles.ImageIconStyle}
                          source={imageData.assets.eye_icon_off}
                        />
                      ) : (
                        <Image
                          alt="eye_icon"
                          style={styles.ImageEyeIconStyle}
                          source={imageData.assets.eye_icon}
                        />
                      )}
                    </TouchableOpacity>
                  </View>
                </View>
              </Box>
              {userReducer.userdetails.multiUser && (
                <Box>
                  <Text
                    style={styles.EmailTextStyle}
                    color="colorTheme.loginSubTitle"
                    fontFamily="fontBrand.loginSubTitle"
                    fontWeight="500"
                    fontStyle="normal"
                  >
                    {t("loginssn")}
                  </Text>

                  <View style={styles.LoginInputField}>
                    <Image
                      alt="ssn_icon"
                      source={imageData.assets.ssnIcon}
                      style={styles.MenuIconStyle}
                    />
                    <View style={styles.PasswordIconStyle}>
                      <RNTextInput
                        style={styles.inputStyleSSN}
                        onChangeText={(val) => updateState({ userSSN: val })}
                        autoCapitalize="none"
                        keyboardType="number-pad"
                        placeholderTextColor={
                          IS_FAST_FUND
                            ? "#000"
                            : IS_HELP_FULL
                            ? "#4D4D4D"
                            : "#fff"
                        }
                        secureTextEntry={enableSSN}
                        returnKeyType="next"
                        maxLength={4}
                        clearButtonMode="always"
                        onSubmitEditing={Keyboard.dismiss}
                        underlineColorAndroid="#f000"
                        blurOnSubmit={false}
                        selectionColor={IS_FAST_FUND ? "#4D4D4D" : "white"}
                        value={userSSN}
                      />

                      <TouchableOpacity
                        onPress={() =>
                          updateState({ enableSSN: !state.enableSSN })
                        }
                      >
                        {enableSSN ? (
                          <Image
                            alt="eye_icon_off"
                            source={imageData.assets.eye_icon_off}
                            style={styles.ImageIconStyle}
                          />
                        ) : (
                          <Image
                            alt="eye_icon"
                            source={imageData.assets.eye_icon}
                            style={styles.ImageEyeIconStyle}
                          />
                        )}
                      </TouchableOpacity>
                    </View>
                  </View>
                </Box>
              )}

              <View style={styles.textLink}>
                <HStack>
                  <Checkbox
                    colorScheme={
                      IS_FAST_FUND ? "orange" : IS_HELP_FULL ? "blue" : "green"
                    }
                    onChange={rememberMe}
                    value={checkRememberMe ? "isChecked" : "notChecked"}
                    accessibilityLabel="checkbox"
                    isChecked={checkRememberMe}
                    isDisabled={disabledRememberMe}
                    size="sm"
                    style={{
                      height: IS_FAST_FUND ? 15 : 20,
                      width: IS_FAST_FUND ? 15 : 20,
                    }}
                    opacity={IS_FAST_FUND && !checkRememberMe ? 0 : 1}
                  />
                  <Text
                    style={styles.remebereMe}
                    fontFamily="fontBrand.loginCheckBoxTitle"
                    fontWeight="500"
                    fontStyle="normal"
                  >
                    {t("remember")}
                  </Text>
                </HStack>

                <Text
                  fontFamily="fontBrand.loginCheckBoxTitle"
                  fontWeight="500"
                  fontStyle="normal"
                  color="colorTheme.forgotPassword"
                  style={styles.forgetPassword}
                  onPress={() => navigation.navigate("ForgetPassword")}
                >
                  {t("forgot")}
                </Text>
              </View>

              <View style={styles.signInBiometric}>
                <Checkbox
                  colorScheme={
                    IS_FAST_FUND ? "orange" : IS_HELP_FULL ? "blue" : "green"
                  }
                  onChange={biometricSignIn}
                  value={checkBiometricSignIn ? "isChecked" : "notChecked"}
                  accessibilityLabel="checkbox"
                  isChecked={checkBiometricSignIn}
                  size="sm"
                  style={{
                    height: IS_FAST_FUND ? 15 : 20,
                    width: IS_FAST_FUND ? 15 : 20,
                  }}
                  opacity={IS_FAST_FUND && !checkBiometricSignIn ? 0 : 1}
                />

                <TouchableOpacity onPress={handleBiometricAuthentication}>
                  {biometryType === "FaceID" && (
                    <Text
                      style={styles.faceTextStyle}
                      fontFamily="fontBrand.loginCheckBoxTitle"
                      fontWeight="500"
                      fontStyle="normal"
                      color="colorTheme.loginAuth"
                    >
                      {t("signInFace")}
                    </Text>
                  )}
                  {biometryType === "TouchID" && (
                    <Text
                      style={styles.faceTextStyle}
                      fontFamily="fontBrand.loginCheckBoxTitle"
                      fontWeight="500"
                      fontStyle="normal"
                      color="colorTheme.loginAuth"
                    >
                      {t("signInBiometricIOS")}
                    </Text>
                  )}
                  {biometryType === "Fingerprint" && (
                    <Text
                      style={styles.faceTextStyle}
                      fontFamily="fontBrand.loginCheckBoxTitle"
                      fontWeight="500"
                      fontStyle="normal"
                      color="colorTheme.loginAuth"
                    >
                      {t("signInBiometricAndroid")}
                    </Text>
                  )}
                </TouchableOpacity>

                {biometryType === "FaceID" && (
                  <Image
                    alt="face_id_icon"
                    source={imageData.assets.face_id_icon}
                    style={styles.FaceIconStyle}
                  />
                )}
                {(biometryType === "TouchID" ||
                  biometryType === "Fingerprint") && (
                  <Image
                    alt="fingerPrintIcon"
                    source={imageData.assets.fingerPrintIcon}
                    style={styles.FaceIconStyle}
                  />
                )}
              </View>

              {!userEmail || !userPassword || errortext === "Invalid Email" ? (
                <TouchableOpacity
                  style={
                    userReducer.userdetails.multiUser
                      ? styles.multiButtonStyle
                      : styles.buttonStyle
                  }
                  activeOpacity={0.5}
                  disabled
                >
                  {/* Disabled button */}
                  <DeactivePaymentButton fromParent={btnName} />
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  style={
                    userReducer.userdetails.multiUser
                      ? styles.multiButtonStyle
                      : styles.buttonStyle
                  }
                  activeOpacity={0.5}
                  onPress={handleLogin}
                >
                  <ActivePaymentButton fromParent={btnName} />
                </TouchableOpacity>
              )}
            </KeyboardAvoidingView>
          </View>
        </ScrollView>

        <ModalView
          visible={modalVisible}
          handelModal={() => updateState({ modalVisible: !state.modalVisible })}
        />

        <AlertWithLink
          visible={showDynamicAlert}
          onClose={() =>
            updateState({ showDynamicAlert: !state.showDynamicAlert })
          }
        />

        <View style={styles.loginFooter}>
          <LoginFooter />
        </View>
      </View>
    </ImageBackground>
  );
};

export default LoginScreenUI;
