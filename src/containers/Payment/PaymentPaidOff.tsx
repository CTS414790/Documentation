import { View } from "native-base";
import React, { useContext } from "react";
import { ImageBackground } from "react-native";
import { ImageContext } from "../context/context";
import styles from "../styles/paymentPaidOffStyle";
import TextComponent from "../../containers/Screens/CustomComponents/TextComponent";

export const PaidOffContent = () => (
  <>
    <TextComponent
      content="homePaidOff"
      fontFamily="fontBrand.paymentPaidOffErr"
      style={styles.headerFont}
    />
    <TextComponent
      content="homePaidOffYou"
      fontFamily="fontBrand.paymentPaidOffErr"
      style={styles.headerFont}
    />
    <View style={styles.ceterView}>
      <TextComponent
        content="homePaidOffIf"
        fontFamily="fontBrand.paymentPaidOffErr1"
        style={styles.contentFont}
      />
      <TextComponent
        content="homePaidOffMaxLower"
        fontFamily="fontBrand.paymentPaidOffErr1"
        style={styles.contentFont}
      />
      <TextComponent
        content="homePaidOffCanLower"
        fontFamily="fontBrand.paymentPaidOffErr1"
        style={styles.contentFont}
      />
    </View>

    <View style={styles.lowerView}>
      <TextComponent
        content="homePaidOffAppLower"
        fontFamily="fontBrand.paymentPaidOffErr1"
        style={styles.contentFont}
      />
    </View>
  </>
);
const PaymentPaidOff: React.FC = () => {
  const context = useContext(ImageContext);
  const BGImage = context.assets.HomeStatusBG;

  return (
    <ImageBackground source={BGImage} style={styles.networkBackImage}>
      <View style={styles.textContainerStyle}>{PaidOffContent()}</View>
    </ImageBackground>
  );
};

export default PaymentPaidOff;
