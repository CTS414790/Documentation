import React, { FC, useContext, memo } from "react";
import { View } from "native-base";
import { ImageBackground } from "react-native";
import { ImageContext } from "../../containers/context/context";
import styles from "../styles/homeComponentStyle";
import TextComponent from "./CustomComponents/TextComponent";

const HomeWithdrawn: FC = memo(() => {
  const { assets } = useContext(ImageContext);
  const BGImage = assets.HomeStatusBG;
  return (
    <ImageBackground
      alt="BGImage"
      source={BGImage}
      style={styles.networkBackImage}
      accessibilityLabel="Withdrawn status background"
    >
      <View style={styles.MainBoxStyle}>
        {/* Title Section */}
        <TextComponent
          content="homeWithdrawnYour"
          color="colorTheme.homeTitle"
          fontFamily="fontBrand.homeCommonBold"
          fontWeight="700"
        />
        <TextComponent
          content="homeWithdrawnWas"
          color="colorTheme.homeTitle"
          marginBottom={10}
          fontFamily="fontBrand.homeCommonBold"
          fontWeight="700"
        />

        {/* Withdrawn Information */}
        <TextComponent content="homeWithdrawnTo" fontWeight="700" />
        <TextComponent content="homeWithdrawnLog" fontWeight="700" />
        <TextComponent content="homeWithdrawnOr" fontWeight="700" />
        <TextComponent
          content="homeWithdrawnNum"
          marginBottom={10}
          fontWeight="700"
          textDecorationColor="colorTheme.white"
        />

        {/* Common Status Messages */}
        <TextComponent content="homeLoanStatusCommon" />
        <TextComponent content="homeLoanStatusCommonApp" />
        <TextComponent content="homeLoanStatusCommonLoan" />
        <TextComponent content="homeLoanStatusCommon4" />
        <TextComponent content="homeLoanStatusCommon5" />
      </View>
    </ImageBackground>
  );
});

export default HomeWithdrawn;
