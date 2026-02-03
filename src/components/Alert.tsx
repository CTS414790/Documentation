import { Alert } from "react-native";

export const DynamicAlert = (title: string, messageBody: string): void => {
  Alert.alert(title, messageBody, [{ text: "Ok" }], { cancelable: true });
};

/*
import { Alert, Platform } from "react-native";

type DynamicAlertOptions = {
  titleStyle?: object;
  messageStyle?: object;
  cancelText?: string;
  okText?: string;
  onCancel?: () => void;
  onOk?: () => void;
};

export const DynamicAlert = (
  title: string,
  messageBody: string,
  options?: DynamicAlertOptions
): void => {
  const { cancelText = "", okText = "Ok", onCancel, onOk } = options || {};

  Alert.alert(
    title,
    messageBody,
    [
      {
        text: cancelText,
        style: "cancel",
        onPress: onCancel,
      },
      {
        text: okText,
        style: Platform.OS === "ios" ? "destructive" : "default",
        onPress: onOk,
      },
    ],
    { cancelable: true }
  );
};
*/
/*
import React, { useState } from "react";
import { Alert, Modal, View, Text, Pressable, StyleSheet, Dimensions } from "react-native";

type DynamicAlertOptions = {
  titleStyle?: object;
  messageStyle?: object;
  okText?: string;
  cancelText?: string;
  okTextStyle?: object;
  cancelTextStyle?: object;
  onOk?: () => void;
  onCancel?: () => void;
};

let setAlertState: React.Dispatch<React.SetStateAction<any>> | null = null;

export const DynamicAlert = (
  title: string,
  messageBody: string,
  options?: DynamicAlertOptions
): void => {
  // If no styles passed, fall back to native Alert.alert
  if (!options?.titleStyle && !options?.messageStyle) {
    Alert.alert(
      title,
      messageBody,
      [{ text: options?.okText || "Ok", onPress: options?.onOk }],
      { cancelable: true }
    );
    return;
  }

  // Else use custom modal
  if (setAlertState) {
    setAlertState({
      visible: true,
      title,
      message: messageBody,
      ...options,
    });
  }
};

export const DynamicAlertProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [alertState, setState] = useState<any>({
    visible: false,
    title: "",
    message: "",
  });

  setAlertState = setState; // expose setter to DynamicAlert()

  const close = () => setState((prev: any) => ({ ...prev, visible: false }));

  return (
    <>
      {children}
      <Modal transparent visible={alertState.visible} animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.container}>
            {alertState.title ? (
              <Text style={[styles.title, alertState.titleStyle]}>{alertState.title}</Text>
            ) : null}
            <Text style={[styles.message, alertState.messageStyle]}>{alertState.message}</Text>

            <View style={styles.actions}>
              {alertState.cancelText && (
                <Pressable
                  style={styles.button}
                  onPress={() => {
                    alertState.onCancel?.();
                    close();
                  }}
                >
                  <Text style={[styles.buttonText, alertState.cancelTextStyle]}>
                    {alertState.cancelText}
                  </Text>
                </Pressable>
              )}
              <Pressable
                style={[styles.button, { backgroundColor: "#b70000" }]}
                onPress={() => {
                  alertState.onOk?.();
                  close();
                }}
              >
                <Text style={[styles.buttonText, alertState.okTextStyle]}>
                  {alertState.okText || "Ok"}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

const { height } = Dimensions.get("window");

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    width: "80%",
    backgroundColor: "white",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
  },
  title: {
    fontWeight: "bold",
    fontSize: height < 690 ? 16 : 20,
    marginBottom: 10,
  },
  message: {
    textAlign: "center",
    fontSize: height < 690 ? 14 : 16,
    marginBottom: 20,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    width: "100%",
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginLeft: 8,
    borderRadius: 6,
  },
  buttonText: {
    fontWeight: "600",
    fontSize: height < 690 ? 14 : 16,
    color: "white",
  },
});
*/

/*
DynamicAlert(
  "Sign Out",
  "Are you sure you want to sign out?",
  {
    titleStyle: { fontSize: 22, fontFamily: fontBrand.header, color: "red" },
    messageStyle: { fontSize: 16, fontFamily: fontBrand.body, color: "#333" },
    okText: t("yes"),
    okTextStyle: { fontSize: 18, fontFamily: fontBrand.bold },
    cancelText: t("cancelModal"),
    cancelTextStyle: { fontSize: 18, fontFamily: fontBrand.body },
    onOk: logoutUser,
  }
);
*/
