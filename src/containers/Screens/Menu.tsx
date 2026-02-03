import { Box, Divider, HStack, ScrollView, Text, View } from "native-base";
import React, { useContext, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Alert, Image, TouchableOpacity } from "react-native";
import SecureStorage from "react-native-encrypted-storage";
import { useDispatch, useSelector } from "react-redux";
import {  useNavigation } from "@react-navigation/native";
import { DynamicAlert } from "../../components/Alert";
import Welcome from "../../components/Welcome";
import { ImageContext } from "../../containers/context/context";
import { NetworkContext } from "../../containers/context/NetworkContext";
import * as LoginServices from "../../services/LoginServices";
import { LOGOUT_USER } from "../../store/actions/login/types";
import { STORED_PAGE_STATE } from "../../store/actions/home/types";
import styles from "../styles/menuStyle";
import { MenuStackParamList } from "../../utils/AppTypes";
import HeadertitleComponent from "../../containers/Payment/Components/HeaderTitleComponent";
import { isLargeIphone } from "../styles/iPhoneScreens";
import { MenuItem, MenuNavigationProp, MenuProps } from "./Utils/types";
import { menuItems } from "./Utils/constants";
const isiPhoneLarge = isLargeIphone();

const Menu = ({ route }: MenuProps) => {
  const { t } = useTranslation();
  const { assets: imageData } = useContext(ImageContext);
  const { isConnected } = useContext(NetworkContext);
  const dispatch = useDispatch();
  const navigation = useNavigation<MenuNavigationProp>();

  const token = useSelector((state: any) => state.tokenReducer.token);
  const loginDetails = useSelector(
    (state: any) => state.loginReducer.loginUserDetails
  );
  const pageState = useSelector(
    (state: any) => state.pagestateReducer.storedPageState
  );

  useEffect(() => {
    if (!pageState.name) {
      dispatch({
        type: STORED_PAGE_STATE,
        payload: { storedPageState: route },
      });
    }
  }, [pageState.name, dispatch, route]);

  const handleLogoutPress = () => {
    if (!isConnected) {
      DynamicAlert("", t("AlertMessages.noInternet"));
      return;
    }

    Alert.alert(
      t("Sign Out"),
      t("Are you sure you want to sign out ?"),
      [
        { text: t("cancelModal"), style: "cancel" },
        { text: t("yes"), onPress: logoutUser, style: "destructive" },
      ],
      { cancelable: true }
    );
  };

  const logoutUser = async () => {
    try {
      const logout = await LoginServices.logoutUser(
        token,
        loginDetails.id,
        loginDetails.sessionId
      );

      if (logout?.loggedOut) {
        dispatch({ type: LOGOUT_USER, payload: {} });
        await SecureStorage.removeItem("token");
      } else {
        DynamicAlert("", t("AlertMessages.genericError"));
      }
    } catch (error) {
      console.error("Logout error:", error);
      DynamicAlert("", t("AlertMessages.genericError"));
    }
  };

  const navigateTo = (screen: keyof MenuStackParamList) => {
    dispatch({ type: STORED_PAGE_STATE, payload: { storedPageState: screen } });
    navigation.navigate(screen);
  };


  const renderMenuItem = (item: MenuItem) => {
    const handlePress = item.isAction
      ? handleLogoutPress
      : () => navigateTo(item.id);

    return (
      <Box key={item.id}>
        <TouchableOpacity
          onPress={handlePress}
          style={styles.menuItemContainer}
          accessibilityLabel={t(item.titleKey)}
        >
          <HStack space={3} px={3} mt={7}>
            <Image
              alt={`${item.id}Menu`}
              source={imageData[item.imageKey]}
              style={styles.ImageStyle}
            />
            <Text
              fontFamily="fontBrand.menuDetailsTitle"
              fontStyle="normal"
              color="colorTheme.menuInnerItemTitle"
              fontWeight="700"
              style={styles.HomeStyle}
              pt={2}
            >
              {t(item.titleKey)}
            </Text>
          </HStack>
          {item.hasArrow && (
            <Image
              alt="ChevronRightIcon"
              source={imageData.ChevronRightIcon}
              style={styles.ImageArrowStyle}
            />
          )}
        </TouchableOpacity>
        {item.hasDivider && (
          <Divider
            style={styles.Divider}
            backgroundColor="colorTheme.menuDivider"
          />
        )}
      </Box>
    );
  };

  return (
    <View style={styles.mainContainer}>
      <Welcome />
      <ScrollView onStartShouldSetResponder={() => true}>
        <View style={styles.MainStyle} backgroundColor="colorTheme.menuBG">
          <HeadertitleComponent
            showBackBtn={false}
            dividerWidth={isiPhoneLarge ? 400 : 350}
            dividerOpacity={0.3}
            title="menu"
            alignment="center"
          />

          {menuItems.map(renderMenuItem)}

          <Divider
            backgroundColor="colorTheme.menuDivider"
            style={styles.Divider}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default Menu;
