import React, { useContext, useState } from "react";
import { Image, TouchableOpacity } from "react-native";
import { Divider, Text, View } from "native-base";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { ImageContext } from "../../containers/context/context";
import * as PaymentServices from "../../services/PaymentServices";
import {
  ACCOUNT_NUMBER,
  PAYMENT_DETAILS,
} from "../../store/actions/payment/types";
import { STORED_TOKEN } from "../../store/actions/token/types";
import { maskedAccountNumberValidator } from "../../utils/validator";
import styles from "../styles/ACSPaymentMethodStyle";
import PaymentMethodACH from "./PaymentMethodACH";
import PaymentMethodDebit from "./PaymentMethodDebit";
import PaymentTitle from "./Components/PaymentTitle";
import SelectOptionDropDown from "./Components/SelectOptionDropDown";
import { IS_LEVEL_UP, IS_MAX_LEND } from "../../utils/AppUtils";
import { usePaymentHandler } from "./CustomHooks/usePaymentHandler";

const ACSPaymentMethod = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const imageData = useContext(ImageContext);

  const { handleDebitViewActive, paymentGlobalState } = usePaymentHandler();

  const { paymentMethodDebitSummary, paymentMethodACHSummary } =
    paymentGlobalState;

  const token = useSelector((state: any) => state.tokenReducer.token);
  const paymentDetails = useSelector(
    (state: any) => state.paymentReducer.paymentdetails
  );
  const debitDetails = useSelector(
    (state: any) => state.paymentReducer.debitDetails
  );
  const userAddedAccountDetails = useSelector(
    (state: any) => state.paymentReducer.userAddedAccountDetails
  );
  const storedHomeData = useSelector(
    (state: any) => state.homeReducer.storedHomeData
  );

  const [paymentMethod, setPaymentMethod] = useState(false);
  const [debitCard, setDebitCard] = useState(false);
  const [achAccount, setAchAccount] = useState(false);
  const [maskedAccountNumber, setMaskedAccountNumber] = useState("");
  const [isShow, setIsShow] = useState(false);
  const [debitConView, setDebitConView] = useState(false);
  const [selectionDropDownText, setSelectionDropDownText] =
    useState("SelectOption");
  const updatePaymentData = (data: any) => {
    dispatch({ type: PAYMENT_DETAILS, payload: data });
  };

  const updateToken = (data: string) => {
    dispatch({ type: STORED_TOKEN, payload: data });
  };

  const updateAccountNumber = (data: string) => {
    dispatch({ type: ACCOUNT_NUMBER, payload: data });
  };

  const payMethod = () => {
    setPaymentMethod(!paymentMethod);
  };

  const paymentOption = async (type: "DEBIT" | "ACH") => {
    payMethod();
    if (type === "DEBIT") {
      const date = new Date();
      setSelectionDropDownText("DebitAct");
      const result = await PaymentServices.getPayment(token, "D", date, false);
      if (!result || result === undefined) {
        updatePaymentData(undefined);
      } else if (result.data) {
        setDebitCard(true);
        setAchAccount(false);
        //TODO: Need to Update these values, COmmented as crashing app
        // updatePaymentData(result.data);
        // updateToken(result.data.tokenToUse);
      }
    } else {
      setSelectionDropDownText("ACHCheckingAccount");
      const result = await PaymentServices.getPayment(
        token,
        "A",
        paymentDetails.achEffectiveDate,
        false
      );
      if (!result || !result.data) {
        // updatePaymentData(undefined);
        return;
      }
      // updatePaymentData(result.data);
      // updateToken(result.data.tokenToUse);

      const account = result.data.bankAccounts?.[0];
      if (account?.accountNumber) {
        //TODO: Determine if this values are used ?
        // const masked = maskedAccountNumberValidator(account.accountNumber);
        // setMaskedAccountNumber(masked);

        setAchAccount(true);
        setDebitCard(false);
        // updateAccountNumber(account.accountNumber);
      }
    }
  };

  const debitView = () => {
    if (paymentMethodDebitSummary) {
      setDebitConView(false);
    }
    handleDebitViewActive();
  };

  const renderSummaryView = () => {
    return (
      <TouchableOpacity onPress={debitView}>
        <PaymentTitle
          displayText="paymentMethod"
          isInActive={true}
          titleIndex={1}
        />

        <View
          style={styles.topSection}
          backgroundColor="colorTheme.paymentChargeOffPayOffBG"
          opacity={IS_LEVEL_UP ? undefined : 1}
        >
          <View style={styles.innerContainer}>
            <Text
              color="colorTheme.paymentMethodInactiveBoxText"
              style={styles.summaryTextStyle}
            >
              {t("methodForm")}:
            </Text>

            <Text
              color="colorTheme.paymentMethodInactiveBoxText"
              style={styles.summaryTextStyle}
            >
              {paymentMethodACHSummary
                ? `${t("CheckingAct")} ${maskedAccountNumberValidator(
                    userAddedAccountDetails?.achAccountNumber
                  )}`
                : `${t("DebitAct")} ${
                    debitDetails.maskedDebitNumber
                      ? debitDetails.maskedDebitNumber
                      : ""
                  }`}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const renderPaymentText = () => {
    return (
      <View>
        <PaymentTitle
          displayText="paymentMethod"
          isInActive={false}
          titleIndex={1}
        />

        <View style={styles.methodLowerText}>
          <Text>
            {debitCard ? (
              <Text
                color="colorTheme.paymentTypeExpandText1"
                style={styles.textStyle}
              >
                {t("debitSelect")}
              </Text>
            ) : achAccount ? (
              <>
                {!isShow && (
                  <>
                    <Text
                      color="colorTheme.paymentTypeExpandText1"
                      style={styles.textStyle}
                    >
                      {t("achMore")}
                    </Text>
                    <Text
                      onPress={() => setIsShow(true)}
                      color="colorTheme.paymentTypeMoreText"
                      style={styles.underlineTextStyle}
                    >
                      {t("More")}
                    </Text>
                  </>
                )}
                {isShow && (
                  <>
                    <Text
                      color="colorTheme.paymentTypeExpandText1"
                      style={styles.textStyle}
                    >
                      {t("achSelect")}
                    </Text>
                    <Text
                      onPress={() => setIsShow(false)}
                      color="colorTheme.paymentTypeMoreText"
                      style={styles.underlineTextStyle}
                    >
                      {t("less")}
                    </Text>
                  </>
                )}
              </>
            ) : (
              <>
                {storedHomeData.accountHeader.customerLoanStatusData
                  .chargeOff === true ? (
                  <Text
                    color="colorTheme.paymentTypeExpandText1"
                    style={styles.textStyle}
                  >
                    {t("chargeOffMethod")}
                  </Text>
                ) : (
                  <Text
                    color="colorTheme.paymentTypeExpandText1"
                    style={styles.textStyle}
                  >
                    {t("acsmethodDebit")}
                  </Text>
                )}
              </>
            )}
          </Text>
        </View>
      </View>
    );
  };

  const renderPaymentSelectionDropDown = () => {
    return (
      <>
        <SelectOptionDropDown
          isInActive={false}
          onDropdownPress={payMethod}
          borderWidth={IS_MAX_LEND || IS_LEVEL_UP ? 0 : 1}
          showDivider={IS_MAX_LEND}
          imageIcon={
            paymentMethod
              ? imageData.assets.arrowUpIconChargeOffSelect
              : imageData.assets.payOffToAmountDropDown
          }
          displayText={selectionDropDownText}
          textColor={
            !debitCard && !achAccount
              ? "colorTheme.paymentMethodSelectOption"
              : "colorTheme.paymentMethodSelectOptionInner"
          }
          topMargin={15}
        />

        {/* Dropdown View START */}
        {paymentMethod && (
          <View
            backgroundColor="colorTheme.paymentChargeOffSelectExpandBG"
            style={styles.selectExpandView}
            borderWidth={IS_MAX_LEND ? 0 : 0.5}
            borderColor="colorTheme.paymentChargeOffSelectExpandBorder"
          >
            <TouchableOpacity
              onPress={() => paymentOption("DEBIT")}
              style={{ width: "100%" }}
            >
              <Text
                color="colorTheme.paymentTypeExpandText"
                style={styles.dropDownOptionTextStyle}
              >
                {t("DebitAct")}
              </Text>
            </TouchableOpacity>

            <Divider
              style={styles.secondDivider}
              bg="colorTheme.paymentChargeOffSelectMiddleBorder"
            />

            <TouchableOpacity
              onPress={() => paymentOption("ACH")}
              style={{ width: "100%" }}
            >
              <View style={{ width: "100%" }}>
                <Text
                  color="colorTheme.paymentTypeExpandText"
                  style={styles.dropDownOptionTextStyle}
                >
                  {t("ACHCheckingAccount")}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        )}
        {/* Dropdown View END */}
      </>
    );
  };

  return (
    <View style={{ alignItems: "center", justifyContent: "center", flex: 1 }}>
      <View style={styles.mainBody}>
        {paymentMethodDebitSummary || paymentMethodACHSummary
          ? renderSummaryView()
          : renderPaymentText()}

        {!paymentMethodDebitSummary &&
          !paymentMethodACHSummary &&
          renderPaymentSelectionDropDown()}

        {debitCard && !paymentMethodDebitSummary && (
          <PaymentMethodDebit parentCallback={() => setDebitCard(false)} />
        )}

        {achAccount && !paymentMethodACHSummary && (
          <PaymentMethodACH goBackMethod={() => setAchAccount(false)} />
        )}
      </View>
    </View>
  );
};

export default ACSPaymentMethod;
