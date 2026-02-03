/* eslint-disable prettier/prettier */
import { Divider, Heading, HStack, Text, View } from "native-base";
import React, { FC, useState } from "react";
import { useTranslation } from "react-i18next";
import { Linking, Modal, Platform, Pressable } from "react-native";
import styles from "../styles/loginStyles";
import { IS_FAST_FUND, IS_LEVEL_UP, IS_MAX_LEND } from "../../utils/AppUtils";

const LoginFooter: FC = () => {
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const { t } = useTranslation();

  const dialerOpen = (): void => {
    let number = "";

    if (IS_MAX_LEND) {
      number =
        Platform.OS === "ios" ? "tel://1-877-936-4336" : "tel:1-877-936-4336";
    } else if (IS_LEVEL_UP) {
      number =
        Platform.OS === "ios" ? "tel://1-833-715-1810" : "tel:1-833-715-1810";
    } else if (IS_FAST_FUND) {
      number =
        Platform.OS === "ios" ? "tel://1-833-845-0966" : "tel:1-833-845-0966";
    } else {
      number =
        Platform.OS === "ios" ? "tel://1-833-863-1086" : "tel:1-833-863-1086";
    }

    Linking.openURL(number);
  };

  const commonQuestionBlock = (textColor: string) => (
    <View style={styles.queCenterText}>
      <HStack space={2}>
        <Text
          style={styles.queText}
          fontFamily="fontBrand.loginFooterTitle1"
          fontWeight="700"
          fontStyle="normal"
          color={textColor}
        >
          {t("que")}
        </Text>
        <Text
          style={styles.queText}
          fontFamily="fontBrand.loginFooterTitle2"
          fontWeight="300"
          fontStyle="normal"
          color={textColor}
        >
          {t("ContactUs")}
        </Text>
      </HStack>
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      <Modal
        animationType="slide"
        transparent
        visible={modalVisible}
        onRequestClose={() => setModalVisible(!modalVisible)}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalText}>{t("loginFooterCall")}</Text>
            <View style={styles.TestStyle} />
            <View style={styles.ModalTextStyle}>
              <Pressable onPress={() => setModalVisible(false)}>
                <Text style={styles.LefttextStyle}>{t("cancelModal")}</Text>
              </Pressable>
              <View style={styles.verticleLine} />
              <Pressable onPress={dialerOpen}>
                <Text style={styles.RighttextStyle}>{t("call")}</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      <View style={styles.footerLinkView}>
        <View style={styles.newInstallmentView}>
          {commonQuestionBlock("colorTheme.white")}
        </View>

        <View style={styles.footerLink}>
          <View style={styles.footerLinkItemStyle}>
            <Pressable onPress={() => Linking.openURL(t("linkingUrl"))}>
              <Heading style={styles.footerText} color="colorTheme.white">
                {t("maxlendCom")}
              </Heading>
            </Pressable>
          </View>
          <Divider orientation="vertical" bg="#fff" />
          <View style={[styles.footerLinkItemStyle, { left: 8 }]}>
            <Pressable onPress={() => setModalVisible(true)}>
              <Heading style={styles.footerText} color="colorTheme.white">
                {t("maxlendCall")}
              </Heading>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
};

export default LoginFooter;
