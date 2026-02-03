/* eslint-disable prettier/prettier */
import { Platform } from "react-native";
import SecureStorage from "react-native-encrypted-storage";
import TouchID from "react-native-touch-id";
import { IS_LEVEL_UP, IS_MAX_LEND } from "../../utils/AppUtils";

const optionalConfigObject = {
  title: "Provide your TouchID",
  imageColor: "#e00606",
  imageErrorColor: "#ff0000",
  sensorDescription: "Touch sensor",
  sensorErrorDescription: "Failed",
  cancelText: "Cancel",
  fallbackLabel: "Show Passcode",
  unifiedErrors: false,
  passcodeFallback: false,
};

export const checkBiometricSupportednEnrolled = async (): Promise<
  boolean | string
> => {
  try {
    const biometryType = await TouchID.isSupported(optionalConfigObject);
    // Save biometry type or default to Fingerprint
    await SecureStorage.setItem("BiometryType", biometryType ?? "Fingerprint");
    return !!biometryType;
  } catch (error: any) {
    const fallback = Platform.OS === "ios" ? "FaceID" : "Fingerprint";
    await SecureStorage.setItem("BiometryType", fallback);

    const errorCode = Platform.OS === "ios" ? error.name : error.code;

    if (
      [
        "LAErrorTouchIDNotEnrolled",
        "LAErrorUserCancel",
        "NOT_AVAILABLE",
        "NOT_ENROLLED",
      ].includes(errorCode)
    ) {
      return `${fallback} setup not found. Please set up ${fallback} on this device.`;
    }

    return Platform.OS === "ios" ? error.message : errorCode;
  }
};

export const authenticateFingerPrint = async (): Promise<boolean | string> => {
  try {
    const biometryType = (await SecureStorage.getItem("BiometryType")) ?? "";
    const biometryLabel =
      Platform.OS === "ios"
        ? biometryType === "FaceID"
          ? "FaceID"
          : "TouchID"
        : "Fingerprint";

    const appName = IS_MAX_LEND
      ? "MaxLend"
      : IS_LEVEL_UP
      ? "Level Up Funding"
      : "Fast Fund Lending";

    return await TouchID.authenticate(
      `Login to ${appName} using ${biometryLabel}`,
      optionalConfigObject
    );
  } catch (error: any) {
    const errorCode = Platform.OS === "ios" ? error.name : error.code;
    return Platform.OS === "ios" ? error.message : errorCode;
  }
};
