import { View } from "native-base";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { Platform, TextStyle, TouchableOpacity } from "react-native";
import Moment from "moment";
import {
  maskedAccountNumberValidator,
  thousandFormatter,
} from "../../utils/validator";
import styles from "../styles/PaymentThanksStyle";
import ActivePaymentButton from "../../components/ActivePaymentButton";
import { DynamicAlert } from "../../components/Alert";
import TextComponent from "../../containers/Screens/CustomComponents/TextComponent";
import { IS_HELP_FULL } from "../../utils/AppUtils";

interface PaymentThanksProps {
  parentToChildPlusData?: boolean;
  parentToChildPayOffData?: boolean;
  thanksToHome: (value: boolean) => void;
}

const PaymentThanks: React.FC<PaymentThanksProps> = ({
  parentToChildPlusData,
  parentToChildPayOffData,
  thanksToHome,
}) => {
  const { t } = useTranslation();
  const { paymentReducer } = useSelector((state: any) => state);

  const [accountNumber, setAccountNumber] = useState("");
  const [transactionNumber, setTransactionNumber] = useState("");
  const [totalTransactionAmount, setTotalTransactionAmount] = useState("");
  const btnName = "BACK TO HOME";

  useEffect(() => {
    const initializePaymentData = () => {
      try {
        // Set transaction amount
        if (parentToChildPlusData) {
          setTotalTransactionAmount(
            thousandFormatter(
              paymentReducer.totalPaymentAmount?.toFixed(2) || "0",
            ),
          );
        } else if (parentToChildPayOffData) {
          const amount =
            paymentReducer.paymentdetails?.totalBalanceAmount -
            paymentReducer.paymentdetails?.totalRebateAmount;
          setTotalTransactionAmount(thousandFormatter(amount.toFixed(2)));
        }

        // Set masked account number

        paymentReducer?.accountNumber &&
          setAccountNumber(
            maskedAccountNumberValidator(paymentReducer.accountNumber),
          );

        // Set transaction number
        if (paymentReducer.postPaymentDetails?.postedPayments?.[0]?.eTranNo) {
          setTransactionNumber(
            paymentReducer.postPaymentDetails.postedPayments[0].eTranNo,
          );
        } else {
          DynamicAlert("", t("AlertMessages.postPaymentFailed"));
        }
      } catch (error) {
        console.error("Error initializing payment data:", error);
        console.warn("Initialize issue", "failed to initialize the data.");
      }
    };

    initializePaymentData();
  }, []);

  const handleGoToHome = () => {
    thanksToHome(true);
  };

  const renderPaymentInfoRow = (
    label: string,
    value: string,
    options?: {
      textTransform?: TextStyle["textTransform"];
      prefix?: string;
    },
  ) => (
    <View style={styles.payBox} backgroundColor="colorTheme.reviewUpperBox">
      <View style={styles.titleStyle}>
        <TextComponent
          content={label}
          fontWeight="700"
          fontFamily="fontBrand.paymentThanksTexts"
          color="colorTheme.paymentTypeNextModalText"
          fontSize={16}
          textTransform={options?.textTransform || "uppercase"}
        />
      </View>
      <View style={styles.dataStyle}>
        <TextComponent
          content={`${options?.prefix || ""}${value}`}
          color="colorTheme.paymentTypeModalValue"
          fontWeight="700"
          fontFamily="fontBrand.paymentThanksBoxData"
          fontSize={16}
          textTransform={options?.textTransform}
        />
      </View>
    </View>
  );

  return (
    <View style={styles.mainViewStyle}>
      <View style={styles.mainBody}>
        <TextComponent
          content={t("paymentThanks")}
          style={[
            styles.topHeadingText,
            {
              paddingTop: IS_HELP_FULL && Platform.OS === "ios" ? 1.5 : 1,
            },
          ]}
          fontFamily="fontBrand.loginFooterWeblink"
        />
        <TextComponent
          content={t("paymentSche")}
          style={styles.nextHeadingText}
          fontFamily="fontBrand.loginFooterWeblink"
        />

        {renderPaymentInfoRow(
          t("paymentThanksPay"),
          `${t("CheckingAct")} ${accountNumber}`,
          {
            textTransform: "uppercase",
          },
        )}

        {renderPaymentInfoRow(
          t("paymentThanksDate"),
          Moment(paymentReducer.transactionDate).format("MM/DD/YYYY"),
        )}

        {renderPaymentInfoRow(
          t("paymentThanksAmount"),
          totalTransactionAmount,
          { prefix: "$" },
        )}

        <View
          style={{
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <TextComponent
            content={t("ConfirmationNumber")}
            color="colorTheme.thanksYouConfirmation"
            fontWeight="700"
            fontFamily="fontBrand.paymentThanksConfirmation"
            fontSize={18}
          />
          <TextComponent
            content={`# ${transactionNumber}`}
            color="colorTheme.thanksYouConfirmation"
            fontWeight="700"
            fontFamily="fontBrand.paymentThanksBoxData"
            fontSize={18}
          />
        </View>

        <View style={{ height: 10, width: "100%" }} />

        <TouchableOpacity onPress={handleGoToHome}>
          <ActivePaymentButton fromParent={btnName} />
        </TouchableOpacity>

        <View>
          <TextComponent
            content={t("paymentStaticTextOne")}
            color="colorTheme.paymentTypeExpandText1"
            fontSize={12}
            textAlign="center"
            fontFamily="fontBrand.paymentStaticTextOne"
            fontStyle="italic"
            fontWeight="600"
            style={{ paddingTop: 5 }}
          />
        </View>
      </View>
    </View>
  );
};

export default PaymentThanks;
