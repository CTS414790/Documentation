import React from "react";
import {
  TextInput,
  KeyboardTypeOptions,
  StyleSheet,
  Dimensions,
  Platform,
} from "react-native";
import { Text, View } from "native-base";
import { paymentMethodChargeOffInputBG } from "../../../theme/BackgroundColor";
import { isLargeIphone } from "../../../containers/styles/iPhoneScreens";

import { useTranslation } from "react-i18next";
import {
  IS_FAST_FUND,
  IS_HELP_FULL,
  IS_LEVEL_UP,
} from "../../../utils/AppUtils";

const isiPhoneLarge = isLargeIphone();
const { height } = Dimensions.get("window");

interface CustomTextInputProps {
  label: string;
  value: string;
  paddingTop?: number;
  onChangeText: (text: string) => void;
  keyboardType?: KeyboardTypeOptions;
  selectionColor?: string;
  maxlength?: number;
  textColor?: string;
  textStyles?: any;
  textInputColor?: string;
  textInputStyles?: any;
  textInputPlaceHolderText?: string;
  textinputplaceholderColor?: string;
  multiline?: boolean;
  numberOfLines?: number;
  isEditable?: boolean;
}

const CustomTextInput: React.FC<CustomTextInputProps> = ({
  label,
  value,
  paddingTop,
  onChangeText,
  keyboardType = "default",
  selectionColor = IS_LEVEL_UP ? "#000000" : "#ffffff",
  maxlength,
  textColor = "colorTheme.paymentTypeExpandText1",
  textStyles,
  textInputStyles,
  isEditable = true,
  textInputPlaceHolderText,
  textinputplaceholderColor,
  multiline,
  numberOfLines,
}) => {
  const { t } = useTranslation();

  return (
    <>
      <Text
        color={textColor}
        style={textStyles ? textStyles : styles.labelStyle}
        pt={paddingTop}
      >
        {t(label)}
      </Text>
      <TextInput
        autoCapitalize="none"
        style={[textInputStyles ? textInputStyles : styles.cardNuminputStyle]}
        keyboardType={keyboardType}
        value={value}
        onChangeText={onChangeText}
        selectionColor={selectionColor}
        maxLength={maxlength}
        placeholder={textInputPlaceHolderText}
        placeholderTextColor={textinputplaceholderColor}
        multiline={multiline}
        numberOfLines={numberOfLines}
        editable={isEditable}
      />
    </>
  );
};

export default CustomTextInput;

const styles = StyleSheet.create({
  labelStyle: {
    fontSize: isiPhoneLarge ? 16 : 14,
  },
  cardNuminputStyle: {
    backgroundColor: paymentMethodChargeOffInputBG,
    marginTop: 3,
    height: Platform.OS === "ios" ? height * 0.05 : height * 0.06,
    width: "100%",
    fontSize: isiPhoneLarge ? 18 : 16,
    paddingLeft: 10,
    color: IS_FAST_FUND || IS_HELP_FULL ? "#fff" : "#000",
  },
});
