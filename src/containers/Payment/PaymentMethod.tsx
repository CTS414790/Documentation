import { Text, View } from "native-base";
import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { paymentMethodBoxBg } from "../../theme/BackgroundColor";

import { maskedAccountNumberValidator } from "../../utils/validator";
import styles from "../styles/paymentMethodStyle";
import { ACCOUNT_NUMBER } from "../../store/actions/payment/types";
import { useDispatch, useSelector } from "react-redux";
import PaymentTitle from "./Components/PaymentTitle";
import ContinueAndCancelLayout from "./Components/ContinueAndCancelLayout";
import { usePaymentHandler } from "./CustomHooks/usePaymentHandler";

const PaymentMethod = () => {
  const dispatch = useDispatch();

  const { paymentGlobalState, updatePaymentGlobalState } = usePaymentHandler();
  const { paymentMethodStatus } = paymentGlobalState;

  const { paymentReducer } = useSelector((state: any) => state);
  const [paymentMethod, setPaymentMethod] =
    useState<boolean>(paymentMethodStatus);
  const [accountNumber, setAccountNumber] = useState<string>("");

  const { t } = useTranslation();

  const resetMethod = () => {
    updatePaymentGlobalState({
      paymentTypeStatus: true,
      paymentDateStatusCallback: false,
    });
    setPaymentMethod((prev) => !prev);
  };

  const paymentType = () => {
    updatePaymentGlobalState({
      paymentTypeStatus: true,
      paymentDateStatusCallback: false,
    });
    setPaymentMethod(false);
  };

  useEffect(() => {
    const fetchAccountNumber = async () => {
      let achAccountNumber = "";
      if (paymentReducer.paymentdetails.bankAccounts !== null) {
        achAccountNumber =
          paymentReducer.paymentdetails.bankAccounts[0]?.accountNumber;
      }
      const maskedAccountNumber =
        maskedAccountNumberValidator(achAccountNumber);
      setAccountNumber(maskedAccountNumber);
      dispatch({ type: ACCOUNT_NUMBER, payload: achAccountNumber });
    };

    fetchAccountNumber();
  }, [paymentReducer.paymentdetails.bankAccounts]);

  const renderInActiveView = () => (
    <>
      <PaymentTitle
        displayText="paymentMethod"
        isInActive={true}
        titleIndex={1}
      />

      <View
        backgroundColor="colorTheme.paymentMethodInactiveBoxBg"
        style={styles.payFormMainView}
      >
        <Text
          color="colorTheme.paymentMethodInactiveBoxText"
          style={styles.inActivePaymentText}
        >
          {t("methodACHOuter")} {accountNumber}
        </Text>
      </View>
    </>
  );

  const renderActiveView = () => (
    <>
      <PaymentTitle
        displayText="paymentMethod"
        isInActive={false}
        titleIndex={1}
      />

      <View style={styles.methodLowerText}>
        <Text
          color="colorTheme.paymentTypeExpandText1"
          style={styles.textStyle}
        >
          {t("methodBank")}{" "}
        </Text>
        <Text
          color="colorTheme.paymentTypeExpandText1"
          style={styles.textStyle}
        >
          {t("methodCall")}
        </Text>
      </View>

      <View style={styles.selectPayFormView}>
        {/* PAY FORM section View START  */}
        <View backgroundColor={paymentMethodBoxBg} style={styles.topSection}>
          <Text
            color="colorTheme.paymentMethodBoxText"
            style={styles.activePaymentText}
          >
            {t("methodACH")} {accountNumber}
          </Text>
        </View>
        {/* PAY FORM section View END  */}

        <ContinueAndCancelLayout
          isContinueDisabled={false}
          onPressContinue={paymentType}
          onPressCancel={resetMethod}
        />
      </View>
    </>
  );

  return (
    <View style={styles.mainBody}>
      {paymentMethod ? renderActiveView() : renderInActiveView()}
    </View>
  );
};

export default PaymentMethod;
