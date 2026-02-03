import { View } from "native-base";
import { FC, useContext } from "react";
import { ImageBackground } from "react-native";
import { ImageContext } from "../../containers/context/context";
import styles from "../styles/homeComponentStyle";
import TextComponent from "./CustomComponents/TextComponent";

const HomeVoided: FC = () => {
  const { assets } = useContext(ImageContext);
  const BGImage = assets.HomeStatusBG;
  return (
    <ImageBackground
      source={BGImage}
      style={styles.networkBackImage}
      accessibilityLabel="Home voided status background"
    >
      <View style={styles.MainBoxStyle}>
        {/* Title Section */}
        <TextComponent
          content="homeVoidedRecent"
          color="colorTheme.homeTitle"
          fontFamily="fontBrand.homeCommonBold"
          fontWeight="700"
        />
        <TextComponent
          content="homeVoided"
          color="colorTheme.homeTitle"
          fontFamily="fontBrand.homeCommonBold"
          fontWeight="700"
          marginBottom={10}
        />

        {/* Contact Information */}
        <TextComponent content="homeVoidedConnect" fontWeight="700" />
        <TextComponent content="homevoidedCus" fontWeight="700" />
        <TextComponent
          content="homeVoidedNum"
          fontWeight="700"
          marginBottom={10}
          textDecoration="underline"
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
};

export default HomeVoided;
