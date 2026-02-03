import React, { FC, useContext } from "react";
import { ImageBackground } from "react-native";
import { View } from "native-base";
import { ImageContext } from "../../containers/context/context";
import styles from "../styles/homeComponentStyle";
import TextComponent from "./CustomComponents/TextComponent";

const HomeEmergent: FC = () => {
  const { assets } = useContext(ImageContext);
  const BGImage = assets.HomeStatusBG;
  return (
    <ImageBackground
      source={BGImage}
      style={styles.networkBackImage}
      accessibilityLabel="Home emergent status background"
    >
      <View style={styles.MainBoxStyle}>
        {/* Title Section */}
        <TextComponent
          content="repaymentDebtContact"
          color="colorTheme.homeTitle"
          fontFamily="fontBrand.homeCommonBold"
          fontWeight="700"
        />
        <TextComponent
          content="repaymentDebtCustomer"
          color="colorTheme.homeTitle"
          fontFamily="fontBrand.homeCommonBold"
          fontWeight="700"
        />

        {/* Combined Text with AT prefix */}
        <View style={styles.combinedTextContainer}>
          <TextComponent
            content="AT"
            color="colorTheme.homeTitle"
            fontFamily="fontBrand.homeCommonBold"
            fontWeight="700"
          />
          <TextComponent
            content="repaymentDebtNum"
            color="colorTheme.homeTitle"
            fontFamily="fontBrand.homeCommonBold"
            fontWeight="700"
            marginHorizontal={2}
          />
        </View>

        {/* Debt Information */}
        <TextComponent content="repaymentDebtAccount" />
        <TextComponent content="repaymentDebtDue" />
        <TextComponent content="repaymentDebtAgency" />
      </View>
    </ImageBackground>
  );
};

export default HomeEmergent;
