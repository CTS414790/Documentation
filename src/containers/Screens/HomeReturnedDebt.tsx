import React, { FC, useContext, memo } from "react";
import { View } from "native-base";
import { ImageBackground, StyleSheet } from "react-native";
import { ImageContext } from "../../containers/context/context";
import styles from "../styles/homeComponentStyle";
import TextComponent from "./CustomComponents/TextComponent";

const HomeReturnedDebt: FC = memo(() => {
  const { assets } = useContext(ImageContext);
  const BGImage = assets.HomeStatusBG;

  return (
    <ImageBackground
      source={BGImage}
      style={styles.networkBackImage}
      accessibilityLabel="Returned debt status background"
    >
      <View style={styles.MainBoxStyle}>
        <View style={localStyles.contentContainer}>
          <TextComponent
            content="returnedDebtMessage1"
            color="colorTheme.otherStatusTextColor"
            fontSize={26}
            fontFamily="fontBrand.homeCommonBold"
            fontWeight="700"
          />
          <TextComponent
            content="returnedDebtMessage2"
            color="colorTheme.otherStatusTextColor"
            fontSize={26}
            fontFamily="fontBrand.homeCommonBold"
            fontWeight="700"
          />
          <View style={localStyles.inlineTextContainer}>
            <TextComponent
              content="at"
              color="colorTheme.otherStatusTextColor"
              fontSize={26}
              fontFamily="fontBrand.homeCommonBold"
              fontWeight="700"
            />
            <TextComponent
              content="returnedDebtMessage3"
              color="colorTheme.otherStatusTextColor"
              fontSize={26}
              fontFamily="fontBrand.homeCommonBold"
              fontWeight="700"
              textDecoration="underline"
              textDecorationColor="colorTheme.white"
            />
          </View>
          <TextComponent
            content="returnedDebtMessage4"
            color="colorTheme.otherStatusTextColor"
            fontSize={26}
            fontFamily="fontBrand.homeCommonBold"
            fontWeight="700"
          />
        </View>
      </View>
    </ImageBackground>
  );
});

const localStyles = StyleSheet.create({
  contentContainer: {
    flexDirection: "column",
    flex: 0.98,
    justifyContent: "center",
    paddingBottom: 150,
    marginTop: 0,
  },
  inlineTextContainer: {
    flexDirection: "row",
    justifyContent: "center",
  },
});

export default HomeReturnedDebt;
