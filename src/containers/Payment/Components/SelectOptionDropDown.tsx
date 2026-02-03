import React from "react";
import { Divider, Image, Text, View } from "native-base";
import { ImageSourcePropType, TouchableOpacity, ViewStyle } from "react-native";
import styles from "../../styles/selectOptionDropDownStyles";
import { useTranslation } from "react-i18next";

type SelectOptionDropDownProps = {
  onDropdownPress: () => void;
  borderWidth?: number;
  imageIcon: ImageSourcePropType;
  showDivider?: boolean;
  displayText?: string;
  topMargin?: number;
  textColor?: string;
  isInActive: boolean;
};

const SelectOptionDropDown = ({
  onDropdownPress,
  imageIcon,
  borderWidth,
  showDivider,
  displayText = "SelectOption",
  topMargin,
  textColor,
  isInActive,
}: SelectOptionDropDownProps) => {
  const { t } = useTranslation();
  return (
    <TouchableOpacity onPress={onDropdownPress}>
      <View
        backgroundColor={
          isInActive
            ? "colorTheme.paymentTypeSelectInactiveBG"
            : "colorTheme.paymentTypeExpandSelectBG"
        }
        borderColor={
          isInActive
            ? "colorTheme.paymentTypeSelectInactive"
            : "colorTheme.paymentTypeExpandSelectBG"
        }
        borderWidth={borderWidth}
        style={[{ marginTop: topMargin }, styles.topSection]}
      >
        <View style={styles.innerContainer}>
          <Text color={textColor} style={styles.dropDownTitleText}>
            {t(displayText)}
          </Text>

          <Image
            source={imageIcon}
            alt="down-arrow"
            style={styles.dropDownImageStyle}
          />
        </View>
      </View>

      {showDivider && <Divider style={styles.divider} bg="#f89c00" />}
    </TouchableOpacity>
  );
};

export default SelectOptionDropDown;
