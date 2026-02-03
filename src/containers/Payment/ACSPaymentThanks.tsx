import { Divider, ScrollView, View } from "native-base";
import React, { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { TouchableOpacity } from "react-native";
import { DynamicAlert } from "../../components/Alert";
import {
  maskedAccountNumberValidator,
  thousandFormatter,
} from "../../utils/validator";
import { createPaymentThanksStyles } from "../styles/ACSPaymentThanksStyle";
import ActivePaymentButton from "../../components/ActivePaymentButton";
import TextComponent from "../../containers/Screens/CustomComponents/TextComponent";
import { useTheme } from "native-base";
import moment from "moment";
import DividerComponent from "./Components/DividerComponent";

interface PostedPayment {
  pmtTranNo?: number;
  eTranNo?: number;
  pmtAmount: number;
  pmtDate: string;
}

interface ACSPaymentThanksProps {
  parentToPaymentType: string;
  thanksToHome: (value: boolean) => void;
}

const ACSPaymentThanks: React.FC<ACSPaymentThanksProps> = ({
  parentToPaymentType,
  thanksToHome,
}) => {
  const theme = useTheme();
  const styles = createPaymentThanksStyles(theme);

  const { t } = useTranslation();
  const [accountNumber, setAccountNumber] = useState("");
  const [transactionNumber, setTransactionNumber] = useState("");
  const [totalTransactionAmount, setTotalTransactionAmount] = useState("");
  const [multiViewResponse, setMultiViewResponse] = useState<PostedPayment[]>(
    []
  );

  const { paymentReducer } = useSelector((state: any) => state);
  const btnName = "BACK TO HOME";

  const formatThousand = useCallback((value: number): string => {
    return thousandFormatter(value.toFixed(2));
  }, []);

  useEffect(() => {
    const initializeComponent = () => {
      try {
        // Set masked account number
        const accountNum =
          parentToPaymentType === "DEBIT"
            ? maskedAccountNumberValidator(
                paymentReducer.debitDetails.debitCardNo
              )
            : maskedAccountNumberValidator(
                paymentReducer.userAddedAccountDetails.achAccountNumber
              );
        setAccountNumber(accountNum);

        // Handle payment details
        if (paymentReducer.postPaymentDetails?.postedPayments) {
          const payments = paymentReducer.postPaymentDetails.postedPayments;

          if (payments.length === 1) {
            const payment = payments[0];
            const tranNo =
              payment.pmtTranNo > 0 ? payment.pmtTranNo : payment.eTranNo ?? 0;

            if (tranNo > 0) {
              setTransactionNumber(tranNo.toString());
              setTotalTransactionAmount(formatThousand(payment.pmtAmount));
            }
          } else {
            setMultiViewResponse(payments);
          }
        } else {
          DynamicAlert("", t("AlertMessages.postPaymentFailed"));
        }
      } catch (error) {
        console.error("Error in ACSPaymentThanks initialization:", error);
        DynamicAlert("", t("AlertMessages.generalError"));
      }
    };

    initializeComponent();
  }, []);

  const handleGoToHome = () => {
    thanksToHome(true);
  };

  const renderMultiPaymentView = () =>
    multiViewResponse.map((data, index) => (
      <View
        key={`payment-${index}`}
        style={styles.multiResponseView}
        backgroundColor="colorTheme.paymentChargeOffMultiThankBG"
      >
        <View style={styles.paymentNumberView}>
          <TextComponent
            content={`${t("acsDetailsPay")} #${index + 1}`}
            color="colorTheme.paymentChargeOffMultiThanksPay"
            fontWeight="700"
            style={styles.titleTextStyle}
          />
        </View>

        <View style={styles.dateView}>
          <View style={styles.innerContainerLeft}>
            <TextComponent
              content={t("ACSDate")}
              color="colorTheme.paymentChargeOffMultiThanksPay"
              fontFamily="fontBrand.paymentThanksBoxHeading"
              fontStyle="italic"
              fontWeight="700"
              textTransform="uppercase"
              style={styles.dataTextStyle}
            />

            <TextComponent
              content={t("paymentThanksAmount")}
              color="colorTheme.paymentChargeOffMultiThanksPay"
              fontFamily="fontBrand.paymentThanksBoxHeading"
              fontStyle="italic"
              fontWeight="700"
              style={styles.dataTextStyle}
            />
          </View>

          <View style={styles.innerContainerRight}>
            <TextComponent
              content={moment(data.pmtDate).format("MM/DD/YYYY")}
              color="colorTheme.paymentChargeOffMultiThanksPay"
              fontFamily="fontBrand.paymentThanksBoxData"
              fontWeight="700"
              style={styles.dataTextStyle}
            />

            <TextComponent
              content={`$${formatThousand(data.pmtAmount)}`}
              color="colorTheme.paymentChargeOffMultiThanksPay"
              fontFamily="fontBrand.paymentThanksBoxData"
              fontWeight="700"
              style={styles.dataTextStyle}
            />
          </View>
        </View>

        <DividerComponent
          opacity={0.3}
          width={"94%"}
          bgColor="#26cc61"
          marginVertical={5}
        />

        <View style={styles.confirmationView}>
          <TextComponent
            content={t("ConfirmationNumber")}
            color="colorTheme.paymentChargeOffMultiThanksPay"
            fontFamily="fontBrand.paymentThanksConfirmationNumberHeading"
            fontStyle="italic"
            fontWeight="700"
            style={styles.titleTextStyle}
          />
          {(data.pmtTranNo ?? 0) > 0 && (
            <TextComponent
              content={`# ${data.pmtTranNo}`}
              color="colorTheme.paymentChargeOffMultiThanksPay"
              fontFamily="fontBrand.paymentThanksConfirmationNumberHeadingData"
              fontWeight="700"
              style={styles.dataTextStyle}
            />
          )}
          {(data.eTranNo ?? 0) > 0 && (
            <TextComponent
              content={`# ${data.eTranNo}`}
              color="colorTheme.paymentChargeOffMultiThanksPay"
              fontFamily="fontBrand.paymentThanksConfirmationNumberHeadingData"
              fontWeight="700"
              style={styles.dataTextStyle}
            />
          )}
        </View>
      </View>
    ));

  const renderSinglePaymentView = () => (
    <>
      <View style={styles.payBox}>
        <TextComponent
          content={t("paymentThanksDate")}
          color="colorTheme.paymentChargeOffMultiThanksPay"
          fontFamily="fontBrand.paymentThanksBoxHeading"
          fontWeight="700"
          textTransform="uppercase"
          style={styles.titleTextStyle}
        />
        <TextComponent
          content={moment(paymentReducer.transactionDate).format("MM/DD/YYYY")}
          color="colorTheme.paymentChargeOffMultiThanksPay"
          fontFamily="fontBrand.paymentThanksBoxData"
          fontWeight="700"
          style={styles.dataTextStyle}
        />
      </View>

      <View style={styles.payBox}>
        <TextComponent
          content={t("paymentThanksAmount")}
          color="colorTheme.paymentChargeOffMultiThanksPay"
          fontFamily="fontBrand.paymentThanksBoxHeading"
          fontWeight="700"
          style={styles.titleTextStyle}
        />
        <TextComponent
          content={`$${totalTransactionAmount}`}
          color="colorTheme.paymentChargeOffMultiThanksPay"
          fontFamily="fontBrand.paymentThanksBoxData"
          fontWeight="700"
          style={styles.dataTextStyle}
        />
      </View>

      <View style={styles.confirmationViewSinglePayment}>
        <TextComponent
          content={t("ConfirmationNumber")}
          color="colorTheme.thanksYouConfirmation"
          fontWeight="700"
          fontFamily="fontBrand.paymentThanksConfirmationNumberHeading"
          style={styles.confirmationTextStyle}
        />
        <TextComponent
          content={`# ${transactionNumber}`}
          color="colorTheme.thanksYouConfirmation"
          fontWeight="500"
          fontFamily="fontBrand.paymentThanksConfirmationNumberHeadingData"
          style={styles.confirmationTextStyle}
        />
      </View>
    </>
  );

  const renderScrollContent = () => {
    return (
      <ScrollView
        style={{ marginTop: 20 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 200 }}
      >
        <View style={styles.payBox}>
          <TextComponent
            content={t("paymentThanksPay")}
            color="colorTheme.paymentChargeOffMultiThanksPay"
            fontFamily="fontBrand.paymentThanksBoxHeading"
            fontWeight="700"
            style={styles.titleTextStyle}
          />
          <TextComponent
            content={`${
              parentToPaymentType === "DEBIT"
                ? t("DebitAct")
                : t("CheckingActAch")
            } ${accountNumber}`}
            color="colorTheme.paymentChargeOffMultiThanksPay"
            fontFamily="fontBrand.paymentThanksBoxData"
            fontWeight="700"
            style={styles.dataTextStyle}
            textTransform="uppercase"
          />
        </View>

        {multiViewResponse.length > 1 ? (
          <View style={{ marginTop: 10 }}>{renderMultiPaymentView()}</View>
        ) : (
          renderSinglePaymentView()
        )}

        <View style={styles.homeButtonView}>
          <TouchableOpacity onPress={handleGoToHome}>
            <ActivePaymentButton fromParent={btnName} />
          </TouchableOpacity>
        </View>

        <View style={styles.bottomContainer}>
          <TextComponent
            content={t("paymentStaticTextOne")}
            color="colorTheme.paymentStaticTextOne"
            textAlign="center"
            style={styles.businessTextStyle}
            fontFamily="fontBrand.paymentStaticTextOne"
            fontStyle="italic"
            fontWeight="600"
          />
        </View>
      </ScrollView>
    );
  };

  return (
    <View style={styles.mainViewStyle}>
      <TextComponent
        content={t("paymentThanks")}
        fontFamily="fontBrand.paymentThanksHeading"
        style={styles.topHeadingText}
      />
      <TextComponent
        content={t("paymentSche")}
        fontFamily="fontBrand.paymentThanksHeading"
        style={styles.nextHeadingText}
      />
      {renderScrollContent()}
    </View>
  );
};

export default ACSPaymentThanks;
