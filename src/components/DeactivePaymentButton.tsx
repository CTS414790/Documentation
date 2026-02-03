/* eslint-disable prettier/prettier */
import React from "react";
import { Dimensions, Platform, View, ViewStyle } from "react-native";
import { Text } from "native-base";
import {
  paymentActiveTextColor,
  paymentDeactivateBtnColor,
} from "../theme/BackgroundColor";
import { isLargeIphone } from "../containers/styles/iPhoneScreens";
import { IS_HELP_FULL, IS_LEVEL_UP, IS_MAX_LEND } from "../utils/AppUtils";

const height = Dimensions.get("window").height;
const width = Dimensions.get("window").width;
const isiPhoneLarge = isLargeIphone();

type DeactivePaymentButtonProps = {
  fromParent:
    | "SAVE CHANGES"
    | "SIGN ME IN"
    | "RESET MY PASSWORD"
    | "SUBMIT PAYMENT"
    | string;
  fontSize?: number;
};

const getButtonWidth = (label: string): number => {
  switch (label) {
    case "SAVE CHANGES":
      return width - 40;
    case "SIGN ME IN":
      return width * 0.67;
    case "RESET MY PASSWORD":
      return width * 0.7;
    case "SUBMIT PAYMENT":
      return width * 0.6;
    default:
      return width * 0.57;
  }
};

const DeactivePaymentButton: React.FC<DeactivePaymentButtonProps> = ({
  fromParent,
  fontSize = 22,
}) => {
  const containerStyle: ViewStyle = {
    backgroundColor: paymentDeactivateBtnColor,
    height: Platform.OS === "android" ? height * 0.058 : height * 0.045,
    width: getButtonWidth(fromParent),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: IS_LEVEL_UP || IS_HELP_FULL ? 100 : 0,
    opacity: IS_LEVEL_UP ? 0.4 : 1,
    transform: IS_MAX_LEND
      ? Platform.OS === "android"
        ? [{ skewX: "0deg" }, { rotateY: "-20deg" }, { rotateX: "30deg" }]
        : [{ skewX: "-20deg" }, { rotateY: "0deg" }, { rotateX: "0deg" }]
      : [{ rotateY: "0deg" }, { rotateX: "0deg" }],
  };

  const textTransform = IS_MAX_LEND
    ? Platform.OS === "android"
      ? [{ rotateY: "-25deg" }, { rotateX: "-25deg" }]
      : [{ rotateY: "-25deg" }, { rotateX: "-43deg" }]
    : [{ rotateY: "0deg" }, { rotateX: "0deg" }];

  return (
    <View style={containerStyle}>
      <Text
        style={{
          color: paymentActiveTextColor,
          fontSize:
            Platform.OS === "android"
              ? fontSize
              : isiPhoneLarge
              ? fontSize
              : fontSize - 2,
          fontWeight: "700",
          transform: textTransform,
        }}
        pt={1.5}
      >
        {fromParent}
      </Text>
    </View>
  );
};

export default DeactivePaymentButton;
