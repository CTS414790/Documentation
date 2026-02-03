import React, { useContext } from "react";
import { StyleSheet, Platform, Dimensions } from "react-native";
import { CheckIcon, Image, Select } from "native-base";
import { isLargeIphone } from "../../../containers/styles/iPhoneScreens";
import { ImageContext } from "../../../containers/context/context";
import { IS_FAST_FUND, IS_HELP_FULL } from "../../../utils/AppUtils";

interface SelectItem {
  label: string;
  value: string;
}

type CustomSelectComponentProps = {
  widthValue?: string;
  widthRatio: number;
  heightRatio?: number;
  selectedValue: string | undefined;
  onValueChange: (value: string) => void;
  dropdownIcon?: any;
  uniqueKey: string;
  items: SelectItem[];
};

const CustomSelectComponent = ({
  widthValue,
  widthRatio,
  heightRatio,
  selectedValue,
  onValueChange,
  dropdownIcon,
  uniqueKey,
  items,
}: CustomSelectComponentProps) => {
  const { height, width } = Dimensions.get("window");
  const isiPhoneLarge = isLargeIphone();
  const imageData = useContext(ImageContext);

  const calculatedHeight =
    Platform.OS === "android"
      ? height * (heightRatio || 0.061)
      : isiPhoneLarge
      ? height * (heightRatio || 0.05)
      : height * (heightRatio || 0.052);

  return (
    <Select
      w={widthValue ? widthValue : width * widthRatio}
      h={calculatedHeight}
      bg="colorTheme.paymentChargeOffDebitState"
      px={2}
      key={uniqueKey}
      marginTop={0.5}
      _text={{
        fontSize: isiPhoneLarge ? 18 : 16,
        color: IS_FAST_FUND || IS_HELP_FULL ? "#fff" : "#000",
      }}
      _selectedItem={{
        endIcon: <CheckIcon color="#F89C00" size="5" />,
      }}
      variant="unstyled"
      borderRadius={0}
      selectedValue={selectedValue}
      onValueChange={onValueChange}
      dropdownIcon={
        dropdownIcon ? (
          <Image source={dropdownIcon} style={styles.dropdownImgNew_style} />
        ) : imageData?.assets?.debitDropDownIcon ? (
          <Image
            source={imageData.assets.debitDropDownIcon}
            style={styles.dropdownImgNew_style}
          />
        ) : undefined
      }
    >
      {items.map((item, index) => (
        <Select.Item
          key={`${item.label}-${index}`}
          label={item.value}
          value={item.value}
        />
      ))}
    </Select>
  );
};

const styles = StyleSheet.create({
  dropdownImgNew_style: {
    height: 12,
    width: 12,
    resizeMode: "contain",
    marginTop: 3,
    right: 5,
  },
});

export default CustomSelectComponent;
