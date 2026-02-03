/**
 * @format
 */
import "react-native-gesture-handler";
import React, { useEffect, useState } from "react";
import { AppRegistry, PermissionsAndroid } from "react-native";
import { Provider } from "react-redux";
import messaging from "@react-native-firebase/messaging";

import App from "./src/App";
import RemotePushController from "./src/services/RemotePushController";
import { name as appName } from "./app.json";
import configureStore from "./src/store/configureStore";

const store = configureStore();

const Root = () => {
  const [isNotificationEnabled, setIsNotificationEnabled] = useState(false);

  /** Request notification permission */
  useEffect(() => {
    const requestUserPermission = async () => {
      try {
        await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
        );

        const authStatus = await messaging().requestPermission();
        const enabled =
          authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
          authStatus === messaging.AuthorizationStatus.PROVISIONAL;

        setIsNotificationEnabled(enabled);
      } catch (err) {
        console.warn("Permission request failed:", err);
      }
    };

    requestUserPermission();
  }, []);

  /** Get FCM token after permission granted */
  useEffect(() => {
    const requestFBToken = async () => {
      try {
        const token = await messaging().getToken();
        console.log("Firebase token received :: ", token);
      } catch (err) {
        console.warn("Failed to get FCM token:", err);
      }
    };

    if (isNotificationEnabled) {
      requestFBToken();
    }
  }, [isNotificationEnabled]);

  return (
    <Provider store={store}>
      <RemotePushController />
      <App />
    </Provider>
  );
};

AppRegistry.registerComponent(appName, () => Root);
