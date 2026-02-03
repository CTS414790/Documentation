import React, { FC, useContext } from "react";
import { ImageBackground } from "react-native";
import { View } from "native-base";
import { ImageContext } from "../../containers/context/context";
import styles from "../styles/homeComponentStyle";
import TextComponent from "./CustomComponents/TextComponent";
const HomeDenied: FC = () => {
  const { assets } = useContext(ImageContext);
  const BGImage = assets.HomeStatusBG;
  return (
    <ImageBackground
      source={BGImage}
      style={styles.networkBackImage}
      accessibilityLabel="Home denied status background"
    >
      <View style={styles.MainBoxStyle}>
        {/* Title Section */}
        <TextComponent
          content="repaymentDenied"
          color="colorTheme.homeTitle"
          fontFamily="fontBrand.homeCommonBold"
          fontWeight="700"
        />
        <TextComponent
          content="repaymentDeniedApp"
          color="colorTheme.homeTitle"
          fontFamily="fontBrand.homeCommonBold"
          fontWeight="700"
        />
        <TextComponent
          content="repaymentDeniedD"
          color="colorTheme.homeTitle"
          fontFamily="fontBrand.homeCommonBold"
          fontWeight="700"
          marginBottom={10}
        />

        {/* Denial Information */}
        <TextComponent content="repaymentDenied24" />
        <TextComponent content="repaymentDenieddenial" />
        <TextComponent content="repaymentDeniedBy" marginBottom={10} />

        {/* Common Status Messages */}
        <TextComponent content="homeLoanStatusCommon" />
        <TextComponent content="homeLoanStatusCommonApp" />
        <TextComponent content="homeLoanStatusCommonLoan" />
        <TextComponent content="homeLoanStatusCommon4" />
        <TextComponent content="homeLoanStatusCommon5" />
      </View>
    </ImageBackground>
  );
};

export default HomeDenied;
