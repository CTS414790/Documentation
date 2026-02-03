import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import React, { useEffect, useRef, useState, useContext } from "react";
import { Alert, Image, PanResponder, Text, View } from "react-native";
import SecureStorage from "react-native-encrypted-storage";
import { useDispatch, useSelector } from "react-redux";
import LoaderScreen from "../../components/LoaderScreen";
import {
  STORED_PAGE_STATE,
  VALIDATE_UNSAVED_CHANGES,
} from "../../store/actions/home/types";
import {
  LOGIN_USER_DETAILS,
  LOGOUT_USER,
} from "../../store/actions/login/types";
import { idleTime } from "../../utils/constant";
import Payment from "../Payment/Payment";

import Home from "../Screens/Home";
import LoanSchedule from "../Screens/LoanSchedule";

import { NOTIFICATION_UI_SHOW } from "../../store/actions/notification/types";
import { ImageContext } from "../../containers/context/context";
import styles from "../styles/dashBoardStyle";
import { DashboardTabParamList, tabNames } from "../../utils/AppTypes";
import MenuStackScreen from "./MenuStackScreen";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import { IS_FAST_FUND, IS_HELP_FULL } from "../../utils/AppUtils";
import { PaymentProvider } from "../../containers/Payment/CustomHooks/usePaymentHandler";

const Tab = createBottomTabNavigator<DashboardTabParamList>();

const DashBoard = () => {
  const [timePassed, setTimestamp] = useState<boolean>(false);
  const timerId = useRef<NodeJS.Timeout | null>(null);
  const [timeForInactivityInSecond] = useState<number>(idleTime);
  const imageData = useContext(ImageContext);

  const dispatch = useDispatch();
  const { pagestateReducer } = useSelector((state: any) => state);

  useEffect(() => {
    resetInactivityTimeout();
    return () => {
      if (timerId.current) clearTimeout(timerId.current);
      setTimestamp(false);
    };
  }, []);

  const updatePageState = (storedPageState: string) => {
    dispatch({
      type: STORED_PAGE_STATE,
      payload: { storedPageState },
    });
  };

  const updateSavedChangesState = (hasUnsavedChanges: boolean) => {
    dispatch({
      type: VALIDATE_UNSAVED_CHANGES,
      payload: { hasUnsavedChanges },
    });
  };

  const panResponder = React.useRef(
    PanResponder.create({
      onStartShouldSetPanResponderCapture: () => {
        resetInactivityTimeout();
        return false;
      },
      onPanResponderTerminationRequest: () => true,
      onShouldBlockNativeResponder: () => false,
    }),
  ).current;

  const resetInactivityTimeout = () => {
    if (timerId.current) clearTimeout(timerId.current);
    timerId.current = setTimeout(async () => {
      const idleUserInsideHome =
        await SecureStorage.getItem("idleUserInsideHome");
      if (idleUserInsideHome === "true") {
        Alert.alert("Idle Timeout", "User has been detected idle", [
          { text: "OK", onPress: () => idleUser() },
        ]);
      }
    }, timeForInactivityInSecond * 1000);
  };

  const idleUser = () => {
    const loginUserdetails = {
      firstName: "",
    };

    dispatch({
      type: NOTIFICATION_UI_SHOW,
      payload: false,
    });
    dispatch({
      type: LOGOUT_USER,
      payload: {},
    });

    dispatch({
      type: LOGIN_USER_DETAILS,
      payload: { loginUserdetails },
    });
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
      setTimestamp(true);
    }, 1000);

    return () => clearTimeout(timeout);
  }, []);

  if (!timePassed) {
    return <LoaderScreen />;
  }

  const loadIcon = (routeName: string, isFocused: boolean) => {
    switch (routeName) {
      case tabNames.Home:
        return isFocused
          ? imageData.assets.HomeActive
          : imageData.assets.HomeInactive;
      case tabNames.LoanSchedule:
        return isFocused
          ? imageData.assets.LoanActive
          : imageData.assets.LoanInactive;
      case tabNames.Payment:
        return isFocused
          ? imageData.assets.PaymentActive
          : imageData.assets.PaymentInactive;
      case tabNames.MenuStackScreen:
        return isFocused
          ? imageData.assets.MenuActive
          : imageData.assets.MenuInactive;
    }
  };
  const renderText = (routeName: string) => {
    switch (routeName) {
      case tabNames.Home:
        return tabNames.Home;
      case tabNames.LoanSchedule:
        return tabNames.LoanSchedule;
      case tabNames.Payment:
        return tabNames.Payment;
      case tabNames.MenuStackScreen:
        return tabNames.Menu;
    }
  };

  const showUnsavedChangesAlert = (onConfirm: () => void) => {
    Alert.alert(
      "Leave Page?",
      "Are you sure you want to leave this page? The changes you made will not be saved.",
      [
        { text: "Stay", style: "cancel" },
        { text: "Leave Page", style: "destructive", onPress: onConfirm },
      ],
    );
  };

  return (
    <View style={{ flex: 1 }} {...panResponder.panHandlers}>
      <PaymentProvider>
        <Tab.Navigator
          initialRouteName={tabNames.Home}
          screenOptions={({ route }) => ({
            tabBarStyle: styles.tabBarStyle,
            tabBarIcon: ({ focused }) => {
              return (
                <View style={styles.tabIconMainView}>
                  <Image
                    alt={focused ? "HomeActive" : "HomeInactive"}
                    style={
                      focused
                        ? route.name === tabNames.LoanSchedule
                          ? [styles.menuActiveStyle, { marginTop: 60 }]
                          : styles.menuActiveStyle
                        : route.name === tabNames.LoanSchedule
                          ? [
                              styles.menuInactiveStyle,
                              { marginTop: hp("7.5%") },
                            ]
                          : styles.menuInactiveStyle
                    }
                    source={loadIcon(route.name, focused)}
                  />
                  <Text
                    style={[
                      styles.menuTextStyle,
                      {
                        color: focused
                          ? IS_FAST_FUND
                            ? "#7DB5C7"
                            : IS_HELP_FULL
                              ? "#00B1D7"
                              : "#fff"
                          : "#fff",
                      },
                    ]}
                  >
                    {renderText(route.name)}
                  </Text>
                </View>
              );
            },
          })}
        >
          <Tab.Screen
            name={tabNames.Home}
            component={Home}
            listeners={({ navigation, route }) => ({
              tabPress: (e) => {
                if (pagestateReducer.hasUnsavedChanges) {
                  showUnsavedChangesAlert(() => {
                    updateSavedChangesState(false);
                    navigation.navigate(tabNames.Home);
                  });
                } else if (
                  (route as any).state &&
                  (route as any).state.routeNames.length > 0
                ) {
                  navigation.navigate(tabNames.Home);
                }
              },
            })}
            options={{
              headerShown: false,
              title: "",
              lazy: true,
            }}
          />
          <Tab.Screen
            name={tabNames.LoanSchedule}
            component={LoanSchedule}
            listeners={({ navigation, route }) => ({
              tabPress: (e) => {
                if (pagestateReducer.hasUnsavedChanges) {
                  showUnsavedChangesAlert(() => {
                    updateSavedChangesState(false);
                    navigation.navigate(tabNames.LoanSchedule);
                  });
                }
              },
            })}
            options={{
              headerShown: false,
              title: "",
              lazy: true,
            }}
          />

          <Tab.Screen
            name={tabNames.Payment}
            component={Payment}
            listeners={({ navigation, route }) => ({
              tabPress: (e) => {
                if (pagestateReducer.hasUnsavedChanges) {
                  e.preventDefault();
                  if (pagestateReducer.hasUnsavedChanges) {
                    showUnsavedChangesAlert(() => {
                      updateSavedChangesState(false);
                      navigation.navigate(tabNames.Payment);
                    });
                  }
                }
              },
            })}
            options={{
              headerShown: false,
              title: "",
              lazy: true,
            }}
          />

          <Tab.Screen
            name={tabNames.MenuStackScreen}
            component={MenuStackScreen}
            listeners={({ navigation, route }) => ({
              tabPress: (e) => {
                if (pagestateReducer.hasUnsavedChanges) {
                  showUnsavedChangesAlert(() => {
                    updateSavedChangesState(false);
                    navigation.navigate(tabNames.MenuStackScreen, {
                      screen: tabNames.Menu,
                    });
                  });
                } else {
                  // Use proper navigation based on your structure
                  if (
                    (route as any).state?.routeNames?.length > 0 &&
                    pagestateReducer.storedPageState !== tabNames.Menu &&
                    pagestateReducer.storedPageState !== "Preferences"
                  ) {
                    updatePageState(tabNames.Menu);
                    navigation.navigate(tabNames.MenuStackScreen, {
                      screen: tabNames.Menu,
                    });
                  } else if (
                    pagestateReducer.storedPageState === tabNames.Menu
                  ) {
                    updatePageState(tabNames.Menu);
                    navigation.navigate(tabNames.Home);
                  } else if (
                    pagestateReducer.storedPageState === "Preferences"
                  ) {
                    updatePageState(tabNames.Menu);
                    navigation.navigate(tabNames.MenuStackScreen, {
                      screen: tabNames.Menu,
                    });
                  } else if (!pagestateReducer.hasUnsavedChanges) {
                    updatePageState(tabNames.Menu);
                    navigation.navigate(tabNames.MenuStackScreen, {
                      screen: tabNames.Menu,
                    });
                  }
                }
              },
            })}
            options={{
              headerShown: false,
              title: "",
              lazy: true,
            }}
          />
        </Tab.Navigator>
      </PaymentProvider>
    </View>
  );
};

export default DashBoard;
