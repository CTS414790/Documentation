import { Image, Text, View } from "native-base";
import { Platform, StyleSheet, TouchableOpacity } from "react-native";
import DividerComponent from "./DividerComponent";
import { useContext } from "react";
import { ImageContext } from "../../../containers/context/context";
import { t } from "i18next";
import { isLargeIphone } from "../../styles/iPhoneScreens";
const isiPhoneLarge = isLargeIphone();

type HeadertitleComponentProps = {
  title: string;
  goBack?: () => void;
  alignment?: "flex-start" | "flex-end" | "center";
  showBackBtn?: Boolean;
  dividerWidth?: number | `${number}%`;
  dividerOpacity?: number;
};
const HeadertitleComponent = ({
  title,
  goBack,
  alignment = "flex-start",
  showBackBtn = true,
  dividerWidth = "100%",
  dividerOpacity,
}: HeadertitleComponentProps) => {
  const imageData = useContext(ImageContext);

  return (
    <>
      <View
        style={{
          justifyContent: alignment,
          alignItems: "center",
          flexDirection: "row",
        }}
      >
        {showBackBtn && (
          <TouchableOpacity
            hitSlop={{ top: 8, left: 8, right: 8, bottom: 8 }}
            onPress={goBack}
          >
            <Image
              alt="ChevronLeftIcon"
              source={imageData.assets.ChevronLeftIcon}
              style={styles.backIconStyle}
            />
          </TouchableOpacity>
        )}

        <Text
          fontFamily="fontBrand.rewardsTitle"
          fontStyle="normal"
          color="colorTheme.rewardsTitle"
          fontWeight="700"
          style={styles.textStyle}
        >
          {t(title)}
        </Text>
      </View>
      <DividerComponent width={dividerWidth} opacity={dividerOpacity} />
    </>
  );
};

const styles = StyleSheet.create({
  backIconStyle: {
    width: 12,
    height: 20,
    top: 2,
  },
  textStyle: {
    left: 13,
    lineHeight: 40,
    fontSize: Platform.OS === "android" ? 28 : isiPhoneLarge ? 28 : 25,
    textTransform: "uppercase",
    textAlign: "center",
  },
});

export default HeadertitleComponent;
