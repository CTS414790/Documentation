import { View } from "native-base";
import React, { FC, useContext } from "react";
import { ImageBackground } from "react-native";
import { ImageContext } from "../../containers/context/context";
import styles from "../styles/homeComponentStyle";
import TextComponent from "./CustomComponents/TextComponent";

const HomePending: FC = () => {
  const { assets } = useContext(ImageContext);
  const BGImage = assets.HomeStatusBG;

  return (
    <ImageBackground
      source={BGImage}
      style={styles.networkBackImage}
      accessibilityLabel="Home pending status background"
    >
      <View style={styles.MainBoxStyle}>
        {/* Title Section */}
        <TextComponent
          content="repaymentpendingA"
          color="colorTheme.homeTitle"
          fontWeight="700"
          fontFamily="fontBrand.homeCommonBold"
        />
        <TextComponent
          content="repaymentpending"
          color="colorTheme.homeTitle"
          fontFamily="fontBrand.homeCommonBold"
          marginBottom={10}
          fontWeight="700"
        />

        {/* Pending Information */}
        <TextComponent
          content="repaymentpendingYou"
          color="colorTheme.otherStatusTextColor"
          fontWeight="700"
        />
        <TextComponent
          content="repaymentpendingApp"
          color="colorTheme.otherStatusTextColor"
          fontWeight="700"
        />
        <TextComponent
          content="repaymentpendingFin"
          color="colorTheme.otherStatusTextColor"
          fontWeight="700"
        />
        <TextComponent
          content="repaymentpendingShow"
          color="colorTheme.otherStatusTextColor"
          fontWeight="700"
        />
        <TextComponent
          content="repaymentpendingMax"
          color="colorTheme.otherStatusTextColor"
          fontWeight="700"
          marginBottom={10}
        />

        <TextComponent
          content="homeLoanStatusCommon"
          color="colorTheme.otherStatusTextColor"
        />
        <TextComponent
          content="homeLoanStatusCommonApp"
          color="colorTheme.otherStatusTextColor"
        />
        <TextComponent
          content="homeLoanStatusCommonLoan"
          color="colorTheme.otherStatusTextColor"
        />
        <TextComponent
          content="homeLoanStatusCommon4"
          color="colorTheme.otherStatusTextColor"
        />
        <TextComponent
          content="homeLoanStatusCommon5"
          color="colorTheme.otherStatusTextColor"
        />
      </View>
    </ImageBackground>
  );
};

export default HomePending;
