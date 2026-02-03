/* eslint-disable prettier/prettier */
import React, { useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import PushNotificationIOS from "@react-native-community/push-notification-ios";
import { Platform } from "react-native";
import PushNotification from "react-native-push-notification";
import messaging from "@react-native-firebase/messaging";
import { connect } from "react-redux";
import {
  NOTIFICATION_BADGE_DATA,
  NOTIFICATION_DATA,
} from "../store/actions/notification/types.js";
import { LOG } from "../utils/logger";

const RemotePushController = (props) => {
  const channelID = "SLC_NOTIFICATION_CHANNEL";
  useEffect(() => {
    // Create channel (Android only)
    if (Platform.OS === "android") {
      PushNotification.createChannel(
        {
          channelId: channelID,
          channelName: "Default Notifications",
          channelDescription: "General notifications",
          importance: 4,
          vibrate: true,
        },
        (created) => LOG.info(`createChannel returned '${created}'`)
      );
    }

    // 2️⃣ Configure PushNotification
    PushNotification.configure({
      onRegister: async (token) => {
        LOG.info("TOKEN:", token);
      },
      onNotification: async (notification) => {
        LOG.info("REMOTE NOTIFICATION ==>", notification);
        handleNotification(notification);
      },
      permissions: { alert: true, badge: true, sound: true },
      popInitialNotification: true,
      requestPermissions: true,
    });

    // 3️⃣ Handle foreground FCM messages
    const unsubscribe = messaging().onMessage(async (remoteMessage) => {
      const title =
        remoteMessage.notification?.title ||
        remoteMessage.data?.title ||
        "No Title";
      const message =
        remoteMessage.notification?.body ||
        remoteMessage.data?.message ||
        "No Message";

      // 👇 Show local notification banner when app in foreground
      PushNotification.localNotification({
        channelId: channelID,
        title,
        message,
        playSound: true,
        soundName: "default",
        importance: "high",
        priority: "high",
        vibrate: true,
        ignoreInForeground: false,
        autoCancel: true
      });

      handleNotification({
        title,
        message,
        foreground: true,
        data: remoteMessage.data,
      });
    });

    return unsubscribe;
  }, []);

  // Handles storing + dispatching notifications
  const handleNotification = async (notification) => {
    const title = notification.title || notification.data?.title || "No Title";
    const message =
      notification.message || notification.data?.message || "No Message";

    const date = new Date();
    const newNotification = {
      id: Math.floor(1000 + Math.random() * 9000),
      title,
      message,
      date,
    };

    // Merge with stored notifications
    const storedData = await AsyncStorage.getItem("NOTIFICATION_DATA");
    const existingNotifications = storedData ? JSON.parse(storedData) : [];
    const mergedData = [newNotification, ...existingNotifications];

    const badgeCountRaw = await AsyncStorage.getItem("BADGE");
    const badgeCount = badgeCountRaw ? JSON.parse(badgeCountRaw) : 0;
    const newBadgeCount = badgeCount + 1;

    await AsyncStorage.setItem("NOTIFICATION_DATA", JSON.stringify(mergedData));
    await AsyncStorage.setItem("BADGE", JSON.stringify(newBadgeCount));

    props.updateNotificationData(mergedData);
    props.updateNotificationBadgeNum(newBadgeCount);

    // Clean up delivered notifications
    if (Platform.OS === "ios") {
      PushNotificationIOS.removeAllDeliveredNotifications();
    } else {
      PushNotification.removeAllDeliveredNotifications();
    }

    // Complete iOS fetch cycle
    if (Platform.OS === "ios" && notification.finish) {
      notification.finish(PushNotificationIOS.FetchResult.NoData);
    }
  };

  return null;
};

const mapStateToProps = (state) => state;
const mapDispatchToProps = (dispatch) => ({
  updateNotificationData: (pushData) =>
    dispatch({ type: NOTIFICATION_DATA, payload: { pushData } }),
  updateNotificationBadgeNum: (badgeData) =>
    dispatch({ type: NOTIFICATION_BADGE_DATA, payload: { badgeData } }),
});

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(RemotePushController);
