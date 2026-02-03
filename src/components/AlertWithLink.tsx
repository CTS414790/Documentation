import React from "react";
import {
  Modal,
  View,
  Text,
  Pressable,
  Linking,
  StyleSheet,
  Platform,
} from "react-native";
import { IS_MAX_LEND, IS_LEVEL_UP, IS_FAST_FUND } from "../utils/AppUtils";
import { env } from "../config";
import {
  maxlendLoginSite,
  maxlendQALoginSite,
  levelUpSite,
  fastFundSite,
} from "../url_constants/serviceURL";
import { useTranslation } from "react-i18next";

type AlertWithLinkProps = {
  visible: boolean;
  onClose: () => void;
  initialText?: string;
  weblink?: string;
  additionalText?: string;
};

const AlertWithLink = ({ visible, onClose }: AlertWithLinkProps) => {
  const { t } = useTranslation();
  const getLinkingURL = (): string => {
    if (IS_MAX_LEND && env.name !== "RELEASE") {
      return maxlendQALoginSite;
    }
    if (IS_LEVEL_UP) return levelUpSite;
    if (IS_FAST_FUND) return fastFundSite;
    return maxlendLoginSite;
  };

  const openWebsite = () => {
    Linking.openURL(getLinkingURL());
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View style={styles.alertBox}>
          <Text style={styles.title}>Account Not Found</Text>

          <Text style={styles.message}>
            Please go to{" "}
            <Text style={styles.link} onPress={openWebsite}>
              {t("maxlendCom")}
            </Text>{" "}
            and log in to create your account.
          </Text>

          <View style={styles.separator} />

          <Pressable style={styles.button} onPress={onClose}>
            <Text style={styles.buttonText}>CLOSE</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)", // native alert dim
    justifyContent: "center",
    alignItems: "center",
  },

  alertBox: {
    width: "78%",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingTop: 16,
    paddingHorizontal: 16,
    paddingBottom: 0,

    // iOS shadow
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },

    // Android elevation
    elevation: 8,
  },

  title: {
    fontSize: 17,
    fontWeight: Platform.OS === "ios" ? "600" : "700",
    textAlign: "center",
    marginBottom: 8,
    color: "#000",
  },

  message: {
    fontSize: 15,
    textAlign: "center",
    color: "#333",
    lineHeight: 20,
    marginBottom: 16,
  },

  link: {
    color: Platform.OS === "ios" ? "#007AFF" : "#1e88e5",
  },

  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#d1d1d6",
  },

  button: {
    height: 44,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    fontSize: 17,
    fontWeight: "600",
    color: Platform.OS === "ios" ? "#007AFF" : "#1e88e5",
  },
});

export default AlertWithLink;
