// Converted and cleaned version with NativeBase replacements
// Notes on replacements are listed below the file.

import React, { useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getUniqueId } from "react-native-device-info";
import SecureStorage from "react-native-encrypted-storage";
import SplashScreen from "react-native-splash-screen";
import { connect } from "react-redux";
import { useTranslation } from "react-i18next";

import { DynamicAlert } from "../../components/Alert";
import { NetworkContext } from "../../containers/context/NetworkContext";
import * as KeychainService from "../../services/keychainService";
import * as LoginServices from "../../services/LoginServices";
import { LOGIN_USER_DETAILS } from "../../store/actions/login/types";
import {
  NOTIFICATION_BADGE_DATA,
  NOTIFICATION_DATA,
} from "../../store/actions/notification/types";
import { STORED_TOKEN } from "../../store/actions/token/types";
import { USER_DETAILS } from "../../store/actions/user/types";
import { emailValidate } from "../../utils/validator";
import * as BiometricAuthentication from "./BiometricAuthentication";
import { LoginScreenState } from "./LoginTypes";
import LoginScreenUI from "./LoginScreenUI";
import { IS_MAX_LEND } from "../../utils/AppUtils";

// Type declarations (example)

type loginScreenProps = {
  updateNotificationData: (data: any[]) => Promise<void>;
  updateNotificationBadgeNum: (n: number) => Promise<void>;
  updateToken: (token: string) => Promise<void>;
  storeUserData: (data: any) => Promise<void>;
  storeLoginUserData: (data: any) => Promise<void>;
  tokenReducer: { token: string };
  userReducer: { userdetails: any };
  notificationReducer: { pushData: any[] };
  navigation: { navigate: (screen: string) => void };
};

const LoginScreen: React.FC<any> = (props: loginScreenProps) => {
  BiometricAuthentication.checkBiometricSupportednEnrolled();

  const [state, setState] = useState<LoginScreenState>({
    userEmail: "",
    disabledUserEmail: false,
    disabledRememberMe: false,
    userPassword: "",
    userSSN: "",
    enableSSN: true,
    errortext: "",
    enablePassword: true,
    checkRememberMe: false,
    checkBiometricSignIn: false,
    btnName: "SIGN ME IN",
    modalVisible: false,
    showDynamicAlert: false,
    biometryType: "",
  });

  const { t } = useTranslation();
  const networkCheck = useContext(NetworkContext);

  useEffect(() => {
    async function fetchREQUEST() {
      await SecureStorage.setItem("idleUserInsideHome", "false");
      await SecureStorage.setItem("MenuFlag", "false");
      if (!networkCheck.isConnected) {
        DynamicAlert("", t("AlertMessages.noInternet"));
        return;
      }

      getMerchantToken("firstCall");

      const typeOfBio = await SecureStorage.getItem("BiometryType");
      setState((prev) => ({ ...prev, biometryType: typeOfBio ?? "" }));

      getNotificationData();
    }

    fetchREQUEST();
    SplashScreen.hide();

    return () => {
      setState((prev) => ({ ...prev, biometryType: prev.biometryType }));
    };
  }, []);

  const getNotificationData = async () => {
    const notificationData = await AsyncStorage.getItem("NOTIFICATION_DATA");
    const badgeCount = await AsyncStorage.getItem("BADGE");
    const notificationCount = JSON.parse(badgeCount ?? "0");

    if (notificationData && props.notificationReducer.pushData.length > 0) {
      const addNotification =
        notificationCount + props.notificationReducer.pushData.length;

      const parsedNotification = JSON.parse(notificationData);
      const merged =
        props.notificationReducer.pushData.concat(parsedNotification);

      const filtered = merged.reduce((acc: any[], curr: any) => {
        const exists = acc.find((item) => item.id === curr.id);
        return exists ? acc : acc.concat(curr);
      }, []);

      await props.updateNotificationData(filtered);
      await props.updateNotificationBadgeNum(addNotification);
    } else if (notificationData) {
      const parsedNotification = JSON.parse(notificationData);
      await props.updateNotificationData(parsedNotification);
      await props.updateNotificationBadgeNum(notificationCount);
    }
  };

  const getMerchantToken = async (callFunc: string) => {
    const token = await LoginServices.getMerchantToken();
    if (token?.writtenToken) {
      await props.updateToken(token.writtenToken);
      await SecureStorage.setItem("token", token.writtenToken);
      if (callFunc === "firstCall") {
        fetchData();
      }
    } else {
      DynamicAlert("", t("AlertMessages.genericError"));
    }
  };

  const fetchData = async () => {
    const remember = await SecureStorage.getItem("rememberMe");
    const bioMetric = await SecureStorage.getItem("biometricSignIn");

    if (remember === "true") {
      const storedEmail = await SecureStorage.getItem("userEmailID");
      setState((prev) => ({
        ...prev,
        checkRememberMe: true,
        userEmail: storedEmail ?? "",
      }));
    }

    if (bioMetric === "true") {
      handleBiometricAuthentication();
      setState((prev) => ({
        ...prev,
        checkBiometricSignIn: true,
        disabledUserEmail: false,
        disabledRememberMe: true,
      }));
    }
  };

  const updateState = (updates: Partial<LoginScreenState>) => {
    setState((prev) => ({ ...prev, ...updates }));
  };

  const validateUserEmail = (email: string) => {
    setState((prev) => ({
      ...prev,
      userEmail: email,
    }));
    const ok = emailValidate(email);
    setState((prev) => ({
      ...prev,
      errortext: ok ? "" : "Invalid Email",
    }));
  };

  const emailValidateFromAPI = async () => {
    if (!networkCheck.isConnected) {
      DynamicAlert("", t("AlertMessages.noInternet"));
      return;
    }
    const uniqueId = getUniqueId();
    const resp = await LoginServices.validateEmailService(
      props.tokenReducer.token,
      state.userEmail,
      uniqueId
    );
    if (resp?.validEmail) {
      await props.storeUserData(resp);
      await props.updateToken(resp.tokenToUse);
      await SecureStorage.setItem("userEmailID", state.userEmail);
    } else {
      setState((prev) => ({
        ...prev,
        userEmail: "",
      }));
      DynamicAlert("", t("AlertMessages.userNotRegistered"));
      if (resp?.validEmail === false) {
        await getMerchantToken("secondCall");
      }
    }
  };

  const onFocusEmailValidate = () => {
    if (!networkCheck.isConnected) {
      DynamicAlert("", t("AlertMessages.noInternet"));
      return;
    }
    if (!state.userEmail) {
      DynamicAlert("", t("AlertMessages.enterEmail"));
      return;
    }
    if (state.errortext) {
      DynamicAlert("", t("AlertMessages.validateEmail"));
      return;
    }
    emailValidateFromAPI();
  };

  const rememberMe = async (e: boolean) => {
    const storedEmail = await SecureStorage.getItem("userEmailID");
    if (e) {
      if (!storedEmail) {
        DynamicAlert("", t("AlertMessages.enterEmail"));
        return;
      }
      if (state.errortext) {
        DynamicAlert("", t("AlertMessages.validateEmail"));
        setState((prev) => ({
          ...prev,
          userEmail: "",
        }));

        return;
      }
      await SecureStorage.setItem("rememberMe", "true");
      await SecureStorage.setItem("userEmailID", storedEmail);
      setState((prev) => ({
        ...prev,
        checkRememberMe: true,
      }));
    } else {
      await SecureStorage.setItem("rememberMe", "false");
      setState((prev) => ({
        ...prev,
        checkRememberMe: false,
      }));
    }
  };

  const biometricSignIn = async (e: boolean) => {
    if (e) {
      const supported =
        await BiometricAuthentication.checkBiometricSupportednEnrolled();
      const storedEmail = await SecureStorage.getItem("userEmailID");
      if (supported === true) {
        if (!storedEmail) {
          DynamicAlert("", t("AlertMessages.enterEmail"));
          return;
        }
        await SecureStorage.setItem("rememberMe", "true");
        await SecureStorage.setItem("biometricSignIn", "true");
        await SecureStorage.setItem("turnOffFaceId", "false");

        setState((prev) => ({
          ...prev,
          disabledUserEmail: false,
          disabledRememberMe: true,
          checkBiometricSignIn: true,
          checkRememberMe: true,
        }));
      } else {
        DynamicAlert("", supported as string);
      }
    } else {
      await SecureStorage.setItem("biometricSignIn", "false");
      await SecureStorage.setItem("turnOffFaceId", "true");
      setState((prev) => ({
        ...prev,
        disabledUserEmail: true,
        disabledRememberMe: false,
        checkBiometricSignIn: false,
        checkRememberMe: true,
      }));
    }
  };

  const handleLogin = async () => {
    if (!networkCheck.isConnected) {
      DynamicAlert("", t("AlertMessages.noInternet"));
      return;
    }
    setState((prev) => ({
      ...prev,
      errortext: "",
    }));

    if (!state.userEmail) {
      DynamicAlert("", t("AlertMessages.enterEmail"));
      return;
    }
    if (!state.userPassword) {
      DynamicAlert("", t("AlertMessages.enterPassword"));
      return;
    }
    const saved = await KeychainService.setCredentials(
      state.userEmail,
      state.userPassword
    );
    if (props.userReducer.userdetails.multiUser) {
      if (state.userSSN.length < 4) {
        DynamicAlert("", t("AlertMessages.enterSSN"));
        return;
      }
      await SecureStorage.setItem("userSSN", state.userSSN);
      const found = props.userReducer.userdetails.users.find(
        (u: any) => u.custSSN === state.userSSN
      );
      if (!found) {
        setState((prev) => ({
          ...prev,
          userSSN: "",
        }));
        DynamicAlert("", t("AlertMessages.verifySSN"));
        return;
      }
      await SecureStorage.setItem("userId", found.userId.toString());
    } else {
      await SecureStorage.setItem("userSSN", "");
      await SecureStorage.setItem(
        "userId",
        props.userReducer.userdetails.users[0].userId.toString()
      );
    }
    const userId = await SecureStorage.getItem("userId");
    const validateUser = await LoginServices.validateUser(
      props.tokenReducer.token,
      state.userEmail,
      state.userPassword,
      state.userSSN,
      userId ?? ""
    );
    if (validateUser.customerLoginResults === 1) {
      await props.storeLoginUserData(validateUser);
      await props.updateToken(validateUser.tokenToUse);
      setState((prev) => ({
        ...prev,
        userEmail: "",
        userPassword: "",
      }));
      await SecureStorage.setItem("enteredPassword", "true");
      await SecureStorage.setItem("userEmailID", state.userEmail);
      props.navigation.navigate("DashBoard");
    } else if (validateUser.customerLoginResults === 6) {
      DynamicAlert("", t("AlertMessages.userBlocked"));
    } else if (validateUser.customerLoginResults === 10) {
      DynamicAlert("", t("AlertMessages.userReset"));
    } 
    else if (IS_MAX_LEND && validateUser.customerLoginResults === 0) {
      if (validateUser.statusDescription === "Account not created.") {
        setState((prev) => ({
          ...prev,
          showDynamicAlert: !prev.showDynamicAlert,
        }));
      }
    }
     else {
      DynamicAlert("", t("AlertMessages.userInvalid"));
    }
  };

  const handleBiometricAuthentication = async () => {
    const bioMetric = await SecureStorage.getItem("biometricSignIn");
    if (bioMetric === "true") {
      const supported =
        await BiometricAuthentication.checkBiometricSupportednEnrolled();
      if (supported === true) {
        const entered = await SecureStorage.getItem("enteredPassword");
        if (entered === "true") {
          await handleFaceID();
        } else {
          DynamicAlert("", t("AlertMessages.fingerChangeDetected"));
        }
      } else {
        DynamicAlert("", supported as string);
      }
    } else {
      await SecureStorage.setItem("enteredPassword", "false");
      DynamicAlert("", t("AlertMessages.enableBiometricsCheckBox"));
    }
  };

  const handleFaceID = async () => {
    if (!networkCheck.isConnected) {
      DynamicAlert("", t("AlertMessages.noInternet"));
      return;
    }
    const creds = await KeychainService.getCredentials();
    if (creds?.username) {
      const auth = await BiometricAuthentication.authenticateFingerPrint();
      if (auth === true) {
        const token = await SecureStorage.getItem("token");
        const ssn = await SecureStorage.getItem("userSSN");
        const userId = await SecureStorage.getItem("userId");
        const validateUser = await LoginServices.validateUser(
          token ?? "",
          creds.username,
          creds.password,
          ssn ?? "",
          userId ?? ""
        );
        if (validateUser.customerLoginResults === 1) {
          await props.storeLoginUserData(validateUser);
          await props.updateToken(validateUser.tokenToUse);
          setState((prev) => ({
            ...prev,
            userEmail: "",
            userPassword: "",
          }));
          props.navigation.navigate("DashBoard");
        } else if (validateUser.customerLoginResults === 6) {
          DynamicAlert("", t("AlertMessages.userBlocked"));
        } else if (validateUser.customerLoginResults === 10) {
          DynamicAlert("", t("AlertMessages.userReset"));
        } else {
          DynamicAlert("", t("AlertMessages.userInvalid"));
        }
      } else {
        DynamicAlert("", auth as string);
      }
    } else {
      DynamicAlert("", t("AlertMessages.firstTimeUser"));
    }
  };

  return (
    <LoginScreenUI
      validateUserEmail={validateUserEmail}
      onFocusEmailValidate={onFocusEmailValidate}
      rememberMe={rememberMe}
      biometricSignIn={biometricSignIn}
      updateState={updateState}
      handleBiometricAuthentication={handleBiometricAuthentication}
      handleLogin={handleLogin}
      state={state}
    />
  );
};

const mapStateToProps = (state: any) => state;
const mapDispatchToProps = (dispatch: any) => ({
  updateToken: (token: string) =>
    dispatch({ type: STORED_TOKEN, payload: { token } }),
  updateNotificationData: (pushData: any) =>
    dispatch({ type: NOTIFICATION_DATA, payload: { pushData } }),
  storeUserData: (userdetails: any) =>
    dispatch({ type: USER_DETAILS, payload: { userdetails } }),
  storeLoginUserData: (loginUserdetails: any) =>
    dispatch({ type: LOGIN_USER_DETAILS, payload: { loginUserdetails } }),
  updateNotificationBadgeNum: (badgeData: any) =>
    dispatch({ type: NOTIFICATION_BADGE_DATA, payload: { badgeData } }),
});

export default connect(mapStateToProps, mapDispatchToProps)(LoginScreen);
