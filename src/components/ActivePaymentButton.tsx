/* eslint-disable prettier/prettier */
import React from "react";
import { Dimensions, Platform, View, ViewStyle, StyleProp } from "react-native";
import { Text } from "native-base";
import {
  paymentActiveBtnColor,
  paymentActiveTextColor,
} from "../theme/BackgroundColor";
import { isLargeIphone } from "../containers/styles/iPhoneScreens";
import { IS_HELP_FULL, IS_LEVEL_UP, IS_MAX_LEND } from "../utils/AppUtils";

const height = Dimensions.get("window").height;
const width = Dimensions.get("window").width;
const isiPhoneLarge = isLargeIphone();

interface ActivePaymentButtonProps {
  fromParent: string;
  fontSize?: number;
}

const ActivePaymentButton: React.FC<ActivePaymentButtonProps> = ({
  fromParent,
  fontSize = 22,
}) => {
  const getWidth = (): number => {
    switch (fromParent) {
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

  const containerStyle: StyleProp<ViewStyle> = {
    backgroundColor: paymentActiveBtnColor,
    height: Platform.OS === "android" ? height * 0.058 : height * 0.045,
    width: getWidth(),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: IS_LEVEL_UP || IS_HELP_FULL ? 40 : undefined,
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

export default ActivePaymentButton;
