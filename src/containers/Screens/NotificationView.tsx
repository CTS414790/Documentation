import AsyncStorage from "@react-native-async-storage/async-storage";
import { Divider, Text, View } from "native-base";
import React, { useState } from "react";
import moment from "moment";
import {
  Dimensions,
  FlatList,
  Image,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { isIphoneX } from "../styles/iPhoneStyles";
import {
  NOTIFICATION_BADGE_DATA,
  NOTIFICATION_DATA,
} from "../../store/actions/notification/types";
import {
  appHeaderTitle,
  appNotificationTitle,
  cardBackground,
  notificationBackColor,
  notificationTextColor,
  notificationReadTextColor,
  statusBar,
  notificationUnReadTextColor,
} from "../../theme/BackgroundColor";

import {
  IS_FAST_FUND,
  IS_HELP_FULL,
  IS_LEVEL_UP,
  IS_MAX_LEND,
} from "../../utils/AppUtils";
import { useNavigation } from "@react-navigation/native";
import {
  NotificationItem,
  MenuNavigationProp,
  NotificationViewProps,
} from "./Utils/types";

const isiPhoneLarge = isIphoneX();

const NotificationView: React.FC<NotificationViewProps> = ({
  visible,
  handelNotification,
  img,
  deleteIcon,
  pushData = [],
  dotsIcon,
  whiteDotsIcon,
}) => {
  const dispatch = useDispatch();
  const [showDeleteIcon, setShowDeleteIcon] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [deletePopUp, setDeletePopUp] = useState(false);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const { badgeData } = useSelector((state: any) => state.notificationReducer);

  const navigation = useNavigation<MenuNavigationProp>();

  //navigationle to redirect back to home screen
  const cancelModalVisible = () => {
    navigation.navigate("Menu");
    handelNotification(false);
    setDeletePopUp(false);
  };

  const onClickCard = async (
    id: string,
    status: "read" | "unread" | undefined
  ) => {
    setSelectedId(id);
    setShowDeleteIcon(false);
    setDeletePopUp(false);
    setExpandedCard(expandedCard === id ? null : id);

    if (status === "unread" || status === undefined) {
      await updateNotificationStatus(id);
    }
  };

  const onClickDots = async (
    id: string,
    status: "read" | "unread" | undefined
  ) => {
    setSelectedId(id);
    setShowDeleteIcon(true);
    setDeletePopUp(!deletePopUp);
    setExpandedCard(null);

    if (status === "unread") {
      await updateBadgeCount();
    }
  };

  const updateNotificationStatus = async (id: string) => {
    const newBadgeCount = badgeData - 1;
    await AsyncStorage.setItem("BADGE", JSON.stringify(newBadgeCount));
    dispatch({
      type: NOTIFICATION_BADGE_DATA,
      payload: { badgeData: newBadgeCount },
    });

    const updatedData = pushData.map((item) => ({
      ...item,
      status: item.id === id ? "read" : item.status || "unread",
    }));

    await AsyncStorage.setItem(
      "NOTIFICATION_DATA",
      JSON.stringify(updatedData)
    );
    dispatch({ type: NOTIFICATION_DATA, payload: { pushData: updatedData } });
  };

  const updateBadgeCount = async () => {
    const newBadgeCount = badgeData - 1;
    await AsyncStorage.setItem("BADGE", JSON.stringify(newBadgeCount));
    dispatch({
      type: NOTIFICATION_BADGE_DATA,
      payload: { badgeData: newBadgeCount },
    });
  };

  const deleteNotification = async (id: string) => {
    const filteredData = pushData.filter((item) => item.id !== id);
    dispatch({ type: NOTIFICATION_DATA, payload: { pushData: filteredData } });
    await AsyncStorage.setItem(
      "NOTIFICATION_DATA",
      JSON.stringify(filteredData)
    );
    setDeletePopUp(false);
  };

  const sortData = (data: NotificationItem[]) => {
    if (Platform.OS === "android") {
      return [...data]
        .map((item) => ({ ...item, date: new Date(item.date) }))
        .sort((a, b) => b.date.getTime() - a.date.getTime());
    }
    return [...data].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  };

  const getBorderColor = () => {
    if (IS_MAX_LEND) return "#F89C00";
    if (IS_HELP_FULL) return "#00B1D7";
    if (IS_LEVEL_UP) return "#85f2a0";
    return null;
  };

  const getUnreadIndicatorColor = () => {
    if (IS_MAX_LEND) return "#F89C00";
    if (IS_HELP_FULL) return "#00B1D7";
    if (IS_LEVEL_UP) return "#1e4547";
    return "#1F4F5E";
  };

  const renderItem = ({ item }: { item: NotificationItem }) => {
    const isSelected = selectedId === item.id;
    const isRead = item.status === "read";
    const borderColor = getBorderColor();
    const unreadIndicatorColor = getUnreadIndicatorColor();

    return (
      <View key={item.id}>
        <View
          backgroundColor={isRead ? appHeaderTitle : cardBackground}
          borderColor={isSelected ? borderColor : null}
          borderRadius={isSelected && !expandedCard ? 2 : null}
          style={[
            isRead ? styles.readCard : styles.card,
            { height: "auto", flex: 0, flexWrap: "wrap", zIndex: 1 },
          ]}
        >
          <View style={{ flexDirection: "row" }}>
            {!isRead && (
              <View
                ml={2}
                style={{
                  height: 15,
                  width: 15,
                  backgroundColor: unreadIndicatorColor,
                  borderRadius: 10,
                  top: 28,
                }}
              />
            )}

            <View
              marginLeft={isRead ? 6 : 0}
              style={{ zIndex: 1, flex: 1, flexWrap: "wrap" }}
            >
              <TouchableOpacity
                onPress={() => onClickCard(item.id, item.status)}
              >
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                >
                  <View style={{ width: "90%" }}>
                    <Text
                      marginLeft={5}
                      fontWeight={isRead ? "400" : "500"}
                      fontFamily="fontBrand.notificationText"
                      fontStyle="normal"
                      color={
                        isRead
                          ? notificationReadTextColor
                          : notificationUnReadTextColor
                      }
                      noOfLines={1}
                    >
                      {item.title}
                    </Text>
                  </View>

                  <View
                    style={{
                      width: "10%",
                      alignItems: "center",
                      alignSelf: "center",
                      paddingBottom: 10,
                    }}
                  >
                    <Pressable
                      hitSlop={{ top: 8, left: 8, right: 8, bottom: 8 }}
                      onPress={() => onClickDots(item.id, item.status)}
                      style={{ height: 15, width: 15 }}
                    >
                      <Image
                        alt="dotsIcon"
                        source={
                          IS_LEVEL_UP && isRead ? whiteDotsIcon : dotsIcon
                        }
                        style={styles.dots}
                      />
                    </Pressable>
                  </View>
                </View>

                <View
                  style={{
                    flexDirection: "row",
                    flex: showDeleteIcon ? 1 : 1.5,
                    justifyContent: "space-between",
                    alignItems: "center",
                    alignSelf: "center",
                    height: "100%",
                  }}
                >
                  <View style={{ width: "90%" }}>
                    <Text
                      color={
                        isRead
                          ? notificationReadTextColor
                          : notificationUnReadTextColor
                      }
                      fontWeight={isRead ? "400" : "500"}
                      fontFamily="fontBrand.notificationText"
                      fontStyle="normal"
                      noOfLines={
                        !isSelected || expandedCard === item.id ? undefined : 1
                      }
                    >
                      {item.message}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>

              <View marginLeft={5} marginVertical={2}>
                <Text
                  color={
                    isRead
                      ? notificationReadTextColor
                      : notificationUnReadTextColor
                  }
                  fontWeight={isRead ? "400" : "500"}
                  fontFamily="fontBrand.notificationText"
                  fontStyle="normal"
                  noOfLines={1}
                >
                  {moment.utc(item.date).local().startOf("seconds").fromNow()}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {deletePopUp && isSelected && (
          <View style={styles.deletePopup}>
            <Pressable
              onPress={() => deleteNotification(item.id)}
              style={styles.deleteButton}
            >
              <Image
                alt="deleteIcon"
                source={deleteIcon}
                style={{ height: 28, width: 25, left: 5 }}
              />
              <View style={{ left: 15 }}>
                <Text fontFamily="fontBrand.notificationText" fontSize="15">
                  Delete
                </Text>
                <Text fontFamily="fontBrand.notificationText" fontSize="15">
                  Delete this notification
                </Text>
              </View>
            </Pressable>
          </View>
        )}

        <Divider
          width={isRead ? "100%" : "94%"}
          style={{
            left: isRead ? 0 : 10,
            height: 0.8,
            marginVertical: isRead ? 6 : 8,
            opacity: isRead ? 0.5 : 0.7,
          }}
          backgroundColor="colorTheme.dividerColor"
        />
      </View>
    );
  };

  return (
    <Modal animationType="none" transparent={true} visible={visible}>
      <TouchableWithoutFeedback onPress={() => setDeletePopUp(false)}>
        <View
          style={styles.centeredView}
          backgroundColor={notificationBackColor}
        >
          <View style={styles.header} backgroundColor={statusBar}>
            <View style={{ flex: 2 }}>
              <Pressable
                // hitSlop={{ top: 8, left: 8, right: 8, bottom: 8 }}
                onPress={cancelModalVisible}
              >
                <Image
                  alt="img"
                  source={img}
                  style={{
                    height: 25,
                    width: 25,
                    resizeMode: "contain",
                    left: 5,
                  }}
                />
              </Pressable>
            </View>

            <View
              style={{
                flex:
                  Platform.OS === "ios"
                    ? IS_FAST_FUND
                      ? 6
                      : isiPhoneLarge
                      ? 4.5
                      : 5.5
                    : 6,
                justifyContent: "center",
                alignContent: "center",
              }}
            >
              <Text
                textTransform="uppercase"
                color={appNotificationTitle}
                fontSize={25}
                fontWeight="700"
                pr={2.0}
                fontFamily="fontBrand.notificationText"
              >
                Notifications
              </Text>
            </View>
          </View>

          <View style={{ flex: 1, top: 10, marginBottom: 20 }}>
            {pushData?.length > 0 ? (
              <FlatList
                data={sortData(pushData)}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
              />
            ) : (
              <Text
                color={notificationTextColor}
                fontSize={18}
                fontWeight="700"
                marginLeft="3"
                marginTop="3"
                fontFamily="fontBrand.notificationText"
              >
                You have no new notifications.
              </Text>
            )}
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    height: "100%",
  },
  readCard: {
    marginHorizontal: 10,
    marginVertical: 1,
  },
  card: {
    marginHorizontal: 10,
    marginVertical: 1,
    paddingVertical: 5,
    shadowColor: "black",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: IS_HELP_FULL ? 0 : 0.02,
    shadowRadius: IS_HELP_FULL ? 0 : Platform.OS === "ios" ? 2 : 5,
    elevation: IS_HELP_FULL ? 0 : Platform.OS === "ios" ? 1 : 5,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height:
      Platform.OS === "ios"
        ? isiPhoneLarge
          ? Dimensions.get("window").height === 844
            ? "11%"
            : Dimensions.get("window").height === 932
            ? "13.5%"
            : "10.5%"
          : "12%"
        : "12.5%",
    paddingTop: Platform.OS === "ios" ? (isiPhoneLarge ? 40 : 20) : 0,
    width: "100%",
    paddingVertical: 0,
  },
  dots: {
    height: 15,
    width: 15,
    resizeMode: "contain",
    top: 6,
  },
  deletePopup: {
    backgroundColor: "#ffffff",
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    zIndex: 9,
    height: 55,
    padding: 5,
    width: "60%",
    position: "absolute",
    left: "32%",
    elevation: 14,
    borderRadius: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  deleteButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
});

export default NotificationView;
