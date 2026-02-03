import { Box, Text, View } from "native-base";
import React, { useContext, useState } from "react";
import {
  Image,
  Platform,
  Pressable,
  StatusBar,
  StatusBarProps,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

import ModalView from "../containers/Screens/ModalView";
import NotificationView from "../containers/Screens/NotificationView";
import { ImageContext } from "../containers/context/context";
import { NOTIFICATION_UI_SHOW } from "../store/actions/notification/types.js";
import { statusBar } from "../theme/BackgroundColor";
import styles from "../../src/containers/styles/welcomeStyles";
import TextComponent from "../containers/Screens/CustomComponents/TextComponent";
import { IS_FAST_FUND, IS_HELP_FULL, IS_MAX_LEND } from "../utils/AppUtils";
import { SafeAreaView } from "react-native-safe-area-context";

interface MyStatusBarProps extends StatusBarProps {
  backgroundColor: string;
}

const MyStatusBar: React.FC<MyStatusBarProps> = ({
  backgroundColor,
  ...props
}) => (
  <View style={[styles.statusBar, { backgroundColor }]}>
    <SafeAreaView>
      <StatusBar translucent backgroundColor={backgroundColor} {...props} />
    </SafeAreaView>
  </View>
);

const Welcome: React.FC = () => {
  const [data, setData] = useState(false);
  const [newNotificationStatus, setNewNotificationStatus] = useState(true);

  const imageData = useContext(ImageContext);
  const dispatch = useDispatch();

  const { loginReducer, notificationReducer } = useSelector(
    (state: any) => state
  );

  const handelModal = (action: boolean) => {
    setData(action);
  };

  const handelNotification = async (action: boolean) => {
    setNewNotificationStatus(false);
    dispatch({
      type: NOTIFICATION_UI_SHOW,
      payload: { notificationUIShow: action },
    });
  };

  return (
    <View>
      <MyStatusBar
        backgroundColor={statusBar}
        barStyle={IS_FAST_FUND ? "dark-content" : "light-content"}
      />

      <Box style={styles.MainBoxStyle} backgroundColor="colorTheme.appHeaderBg">
        <View style={styles.TopStyle} p={3}>
          <TextComponent
            fontWeight={700}
            style={styles.headerStyle}
            fontFamily="fontBrand.appHeaderText"
            color="colorTheme.appHeaderTitle"
            content={`HELLO, ${loginReducer.loginUserDetails.firstName}`}
          />

          <Pressable
            onPress={() => handelModal(true)}
            style={{ width: "12%", marginLeft: 15 }}
          >
            <Image
              alt="HeaderCall"
              source={imageData.assets.HeaderCall}
              style={styles.callIconStyle}
            />
          </Pressable>

          <Pressable
            onPress={() => handelNotification(true)}
            disabled={false}
            style={{ width: "12%" }}
          >
            {notificationReducer.badgeData > 0 && (
              <View
                style={[
                  styles.badge,
                  {
                    right: newNotificationStatus
                      ? IS_MAX_LEND || IS_HELP_FULL
                        ? Platform.OS === "android"
                          ? 15
                          : 20
                        : 20
                      : 0,
                  },
                ]}
              >
                <Text
                  style={{
                    fontSize: 8,
                    textAlign: "center",
                    fontWeight: "700",
                  }}
                >
                  {notificationReducer.badgeData > 0
                    ? notificationReducer.badgeData
                    : null}
                </Text>
              </View>
            )}
            <Image
              alt="HeaderNotification"
              source={imageData.assets.HeaderNotification}
              style={styles.NotificationStyle}
            />
          </Pressable>
        </View>
      </Box>

      <ModalView visible={data} handelModal={(e: boolean) => handelModal(e)} />
      <NotificationView
        visible={notificationReducer.notificationUIShow}
        handelNotification={(e: boolean) => handelNotification(e)}
        img={imageData.assets.leftArrow}
        deleteIcon={imageData.assets.deleteIcon}
        pushData={notificationReducer.pushData}
        dotsIcon={imageData.assets.dots}
        whiteDotsIcon={imageData.assets.whiteDots}
      />
    </View>
  );
};

export default Welcome;
