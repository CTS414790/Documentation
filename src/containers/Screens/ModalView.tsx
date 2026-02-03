import React from "react";
import { Linking, Modal, Pressable, Text, View, Platform } from "react-native";
import DeviceInfo from "react-native-device-info";
import {
  levelUpBundleId,
  maxlendBundleId,
  fastFundBundleId,
  helpFulBundleId,
} from "../../utils/constant";
import styles from "../styles/modalComponentStyle";

interface ModalViewProps {
  visible: boolean;
  handelModal: (visible: boolean) => void;
}

const bundleIds = DeviceInfo.getBundleId();

const phoneNumbers = {
  [maxlendBundleId]: "877-936-4336",
  [levelUpBundleId]: "833-715-1810",
  [fastFundBundleId]: "833-845-0966",
  [helpFulBundleId]: "833-863-1086",
};

const phoneLinks = {
  [maxlendBundleId]: "1 (877) 936-4336",
  [levelUpBundleId]: "1 (833) 715-1810",
  [fastFundBundleId]: "1 (833) 845-0966",
  [helpFulBundleId]: "1 (833) 863-1086",
};

const ModalView: React.FC<ModalViewProps> = ({ visible, handelModal }) => {
  const cancelModalVisible = () => {
    handelModal(false);
  };

  const dialerOpen = () => {
    const number = phoneLinks[bundleIds] || phoneLinks[helpFulBundleId];
    const dialerPrefix = Platform.OS === "ios" ? "tel://" : "tel:";
    Linking.openURL(`${dialerPrefix}${number}`);
  };

  const getDisplayNumber = () => {
    return phoneNumbers[bundleIds] || phoneNumbers[helpFulBundleId];
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={cancelModalVisible}
    >
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text style={styles.modalText}>{getDisplayNumber()}</Text>
          <View style={styles.TestStyle} />

          <View style={styles.ModalTextStyle}>
            <Pressable
              onPress={cancelModalVisible}
              style={({ pressed }) => [{ opacity: pressed ? 0.5 : 1 }]}
            >
              <Text style={styles.LefttextStyle}>Cancel</Text>
            </Pressable>

            <View style={styles.verticleLine} />

            <Pressable
              onPress={dialerOpen}
              style={({ pressed }) => [{ opacity: pressed ? 0.5 : 1 }]}
            >
              <Text style={styles.RighttextStyle}>Call</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ModalView;
