import React, { useContext } from "react";
import { Text, View } from "native-base";
import { withTranslation, useTranslation } from "react-i18next";
import { ImageBackground } from "react-native";
import { useSelector } from "react-redux";
import { ImageContext } from "../../containers/context/context";
import styles from "../styles/paymentErrorStyle";

interface PaymentErrorProps {
  errorFlag:
    | "paymentDetailsFalse"
    | "isValidForPaymentFalse"
    | "canUseExistingBankFalse";
}

const PaymentError: React.FC<PaymentErrorProps> = ({ errorFlag }) => {
  const { t } = useTranslation();
  const BGImage = useContext(ImageContext).assets.HomeStatusBG;
  const homeReducer = useSelector((state: any) => state.homeReducer);

  return (
    <ImageBackground source={BGImage} style={styles.networkBackImage}>
      <View style={styles.MainBoxStyle}>
        {errorFlag === "paymentDetailsFalse" && (
          <View
            flexDirection="column"
            flex={1}
            justifyContent="center"
            paddingBottom={200}
            marginTop={50}
            paddingLeft={10}
            paddingRight={10}
          >
            <Text
              color="colorTheme.errorText"
              fontSize={26}
              textAlign="center"
              fontFamily="fontBrand.paymentPaidOffErr"
              fontStyle="normal"
              fontWeight={700}
              paddingBottom={4}
            >
              {t("paymentDetailsError")}
            </Text>
            <Text
              color="colorTheme.errorText"
              fontSize={24}
              textAlign="center"
              fontFamily="fontBrand.paymentPaidOffErr"
              fontStyle="normal"
              fontWeight={700}
              paddingBottom={4}
            >
              {t("paymentDetailsError1")}
            </Text>
            <Text
              color="colorTheme.errorText"
              fontSize={24}
              textAlign="center"
              fontFamily="fontBrand.paymentPaidOffErr"
              fontStyle="normal"
              fontWeight={700}
            >
              {t("paymentDetailsError2")}
            </Text>
          </View>
        )}

        {errorFlag === "isValidForPaymentFalse" && (
          <View
            flexDirection="column"
            flex={1}
            justifyContent="center"
            paddingBottom={200}
            marginTop={50}
            paddingLeft={10}
            paddingRight={10}
          >
            <Text
              color="colorTheme.errorTitle"
              fontSize={25}
              textAlign="center"
              fontFamily="fontBrand.paymentPaidOffErr"
              fontStyle="normal"
              fontWeight={700}
              paddingBottom={10}
            >
              {t("isValidForPaymentError")}
            </Text>
            <Text
              color="colorTheme.errorText"
              fontSize={22}
              textAlign="center"
              fontFamily="fontBrand.paymentPaidOffErr1"
              fontStyle="normal"
              fontWeight={700}
            >
              {t("isValidForPaymentError1")}
            </Text>
            <Text
              color="colorTheme.errorText"
              fontSize={22}
              textAlign="center"
              fontFamily="fontBrand.paymentPaidOffErr1"
              fontStyle="normal"
              fontWeight={700}
            >
              {t("isValidForPaymentError2")}
            </Text>
          </View>
        )}

        {homeReducer.storedHomeData?.accountHeader?.customerLoanStatusData
          ?.goodStanding === true &&
          errorFlag === "canUseExistingBankFalse" && (
            <View
              flexDirection="column"
              flex={1}
              justifyContent="center"
              paddingBottom={200}
              marginTop={50}
              paddingLeft={10}
              paddingRight={10}
            >
              <Text
                color="colorTheme.errorText"
                fontSize={26}
                textAlign="center"
                fontFamily="fontBrand.paymentPaidOffErr"
                fontStyle="normal"
                fontWeight={700}
                paddingBottom={10}
              >
                {t("canUseExistingBankError")}
              </Text>
              <Text
                color="colorTheme.errorText"
                fontSize={22}
                textAlign="center"
                fontFamily="fontBrand.paymentPaidOffErr1"
                fontStyle="italic"
                fontWeight={400}
              >
                {t("canUseExistingBankError1")}
              </Text>
            </View>
          )}
      </View>
    </ImageBackground>
  );
};

export default withTranslation()(PaymentError);
