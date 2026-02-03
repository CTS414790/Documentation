import React, { useState, useEffect, useContext } from "react";
import {
  Box,
  Center,
  Divider,
  HStack,
  Pressable,
  Stack,
  Text,
  View,
} from "native-base";
import { useTranslation } from "react-i18next";
import {
  Alert,
  Dimensions,
  Image,
  Platform,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import Moment from "moment";

import { ImageContext } from "../../containers/context/context";
import * as PaymentServices from "../../services/PaymentServices";
import {
  PAYMENT_DETAILS,
  PAYMENT_FORM_SUBMIT_DETAILS,
  TOTAL_PAYMENTAMOUNT,
} from "../../store/actions/payment/types";
import { STORED_TOKEN } from "../../store/actions/token/types";
import { textInputPlaceHolderColor } from "../../theme/BackgroundColor";

import {
  FixedRoundOfNumber,
  FixedTwoDigitDecimal,
  textInputSymbolValidate,
  thousandFormatter,
} from "../../utils/validator";
import { isIphoneX } from "../styles/iPhoneStyles";
import styles from "../styles/paymentTypeStyle";

import ActivePaymentButton from "../../components/ActivePaymentButton";
import DeactivePaymentButton from "../../components/DeactivePaymentButton";
import { IS_LEVEL_UP, IS_MAX_LEND } from "../../utils/AppUtils";
import SelectOptionDropDown from "./Components/SelectOptionDropDown";
import PaymentTitle from "./Components/PaymentTitle";
import { usePaymentHandler } from "./CustomHooks/usePaymentHandler";

const PaymentType = () => {
  const { t } = useTranslation();
  const imageData = useContext(ImageContext).assets;
  const {
    handlePaymentData,
    handlePaymentAndData,
    handlePaymentPayOffData,
    handlePlusSummary,
    handleNextSummart,
    paymentGlobalState,
    updatePaymentGlobalState,
  } = usePaymentHandler();

  const {
    removeSelect,
    payPlusScreenSummary,
    payOffScreenStatus,
    paymentTypeStatus,
    paymentNextTypeStatus,
    paymentPlusTypeStatus,
  } = paymentGlobalState;
  const { paymentReducer, tokenReducer } = useSelector((state: any) => state);

  const isiPhoneLarge = isIphoneX();
  const { height, width } = Dimensions.get("window");
  const dispatch = useDispatch();

  const [state, setState] = useState({
    isOpen: false,
    isType: true,
    isNextOpen: false,
    isPayOffOpen: paymentNextTypeStatus,
    isPaymentPlus: paymentPlusTypeStatus,
    isShow: false,
    isPayOffLoanCont: payPlusScreenSummary,
    isPaymentPlusCont: payOffScreenStatus,
    addOn: 0,
    addOnSummary: 0,
    transactionStausCode: "",
    dueDate: "",
    apideleteTransactionDate: "",
    totalPaymentAmount: paymentReducer.paymentdetails.totalCurrentAmountDue,
    isContinue: removeSelect,
    pendingModal: false,
    collapseView: false,
    btnName: "CONTINUE",
  });

  useEffect(() => {
    retrivePendingTransactionAmount();
    const fullMinDate = paymentReducer.paymentdetails.achEffectiveDate;
    const MinYear = Moment(fullMinDate).format("YYYY");
    const MinMonth = Moment(fullMinDate).format("MM");
    const MinDay = Moment(fullMinDate).format("DD");

    const fullMaxDate = paymentReducer.paymentdetails.loanDueDate;
    const MaxYear = Moment(fullMaxDate).format("YYYY");
    const MaxMonth = Moment(fullMaxDate).format("MM");
    const MaxDay = Moment(fullMaxDate).format("DD");

    const achDate = Moment([MinYear, MinMonth, MinDay]);
    const loanDate = Moment([MaxYear, MaxMonth, MaxDay]);

    if (
      loanDate.diff(achDate, "days") === 0 ||
      (Number(MinDay) >= Number(MaxDay) && Number(MinMonth) >= Number(MaxMonth))
    ) {
      setState((prev) => ({
        ...prev,
        dueDate: Moment(fullMinDate).format("MM/DD/YY"),
        apideleteTransactionDate: fullMinDate,
      }));
    } else if (paymentReducer.paymentdetails.loanDueDate) {
      setState((prev) => ({
        ...prev,
        dueDate: Moment(fullMaxDate).format("MM/DD/YY"),
        apideleteTransactionDate: fullMinDate,
      }));
    }
  }, []);

  const retrivePendingTransactionAmount = () => {
    let transactionStausCode = "";

    if (paymentReducer.paymentdetails.pendingACHTransactions !== null) {
      for (
        let i = 0;
        i < paymentReducer.paymentdetails.pendingACHTransactions.length;
        i++
      ) {
        transactionStausCode =
          paymentReducer.paymentdetails.pendingACHTransactions[i].tranStausCode;
      }
    }

    if (paymentReducer.paymentdetails.pendingCardTransactions !== null) {
      for (
        let i = 0;
        i < paymentReducer.paymentdetails.pendingCardTransactions.length;
        i++
      ) {
        transactionStausCode =
          paymentReducer.paymentdetails.pendingCardTransactions[i]
            .tranStausCode;
      }
    }

    setState((prev) => ({ ...prev, transactionStausCode }));
  };

  const deletePendingTransaction = async () => {
    const paymentData = await PaymentServices.getPayment(
      tokenReducer.token,
      "A",
      state.apideleteTransactionDate,
      true,
    );

    const data = paymentData.data;

    const tokenToUse = data.tokenToUse;

    if (paymentData.data) {
      setState((prev) => ({
        ...prev,
        isPayOffOpen: !prev.isPayOffOpen,
        pendingModal: false,
      }));

      dispatch({ type: PAYMENT_DETAILS, payload: { data } });
      dispatch({ type: STORED_TOKEN, payload: { tokenToUse } });
      retrivePendingTransactionAmount();
    }
  };

  const onNextClose = () => {
    setState((prev) => ({
      ...prev,
      isOpen: !prev.isOpen,
      isNextOpen: false,
      isPaymentPlusCont: false,
    }));
  };

  const payOffLoanContinue = async () => {
    updatePaymentGlobalState({
      paymentTypeStatus: false,
      paymentDateStatusCallback: false,
    });

    handlePaymentData(true);
    handlePaymentAndData(false);
    handlePaymentPayOffData(true);

    const additionalAmount = { additionalAmount: state.addOn };
    updatePaymentFormDetails(additionalAmount);

    setState((prev) => ({
      ...prev,
      isPayOffLoanCont: true,
      isPaymentPlusCont: false,
      isOpen: !prev.isOpen,
      isNextOpen: false,
      isPayOffOpen: false,
      isType: false,
      isContinue: true,
    }));
  };

  const paymentPlusContinue = async () => {
    const additionalAmount = state.addOn;
    updatePaymentFormDetails(additionalAmount);
    updatePaymentGlobalState({
      paymentTypeStatus: false,
      paymentDateStatusCallback: false,
    });

    handlePaymentAndData(true);

    setState((prev) => ({
      ...prev,
      isPaymentPlusCont: true,
      isPayOffLoanCont: false,
      isOpen: false,
      isPaymentPlus: false,
      isType: false,
      isContinue: true,
      addOnSummary: prev.addOn,
      addOn: 0,
    }));
  };

  const updateTotalPaymentAmount = (totalPaymentAmount) => {
    dispatch({ type: TOTAL_PAYMENTAMOUNT, payload: { totalPaymentAmount } });
  };

  const updatePaymentFormDetails = (getFormPaymentData) => {
    dispatch({
      type: PAYMENT_FORM_SUBMIT_DETAILS,
      payload: { getFormPaymentData },
    });
  };

  const validateAmount = async (addOn: string) => {
    let totalAmount = 0;
    let paymentPlusAmount = 0;
    const validator = textInputSymbolValidate(addOn);

    if (addOn !== "") {
      totalAmount =
        parseFloat(paymentReducer.paymentdetails.totalCurrentAmountDue) +
        parseFloat(validator);
      paymentPlusAmount =
        paymentReducer.paymentdetails.totalBalanceAmount -
        paymentReducer.paymentdetails.minPrinOnlyBalanceAmount;
    }

    if (parseFloat(paymentPlusAmount.toString()) < totalAmount) {
      Alert.alert(
        "",
        `${t("AlertMessages.exceedPayPlusAmount")} ${paymentPlusAmount}.\n\n${t(
          "AlertMessages.chooseOne",
        )}`,
        [
          {
            text: "Change Payment Amount",
            onPress: () => navigateToChangePaymentAmount(),
          },
          { text: "See Payoff Estimate", onPress: () => navigateToPayOff() },
        ],
        { cancelable: true },
      );
      paymentPlusAmount = 0;
      setState((prev) => ({
        ...prev,
        addOn: parseInt(addOn),
        totalPaymentAmount: totalAmount,
      }));
      await updateTotalPaymentAmount(
        paymentReducer.paymentdetails.totalCurrentAmountDue,
      );
    } else if (!isNaN(totalAmount)) {
      const roundedNumber = FixedRoundOfNumber(validator);
      setState((prev) => ({ ...prev, addOn: roundedNumber }));

      if (totalAmount === 0) {
        setState((prev) => ({
          ...prev,
          totalPaymentAmount:
            paymentReducer.paymentdetails.totalCurrentAmountDue,
        }));
        await updateTotalPaymentAmount(
          paymentReducer.paymentdetails.totalCurrentAmountDue,
        );
      } else {
        setState((prev) => ({ ...prev, totalPaymentAmount: totalAmount }));
        await updateTotalPaymentAmount(totalAmount);
      }
    }
  };

  const navigateToChangePaymentAmount = () => {
    setState((prev) => ({
      ...prev,
      addOn: 0,
      totalPaymentAmount: paymentReducer.paymentdetails.totalCurrentAmountDue,
    }));
  };

  const navigateToPayOff = () => {
    retrivePendingTransactionAmount();
    setState((prev) => ({
      ...prev,
      addOn: 0,
      totalPaymentAmount: paymentReducer.paymentdetails.totalCurrentAmountDue,
    }));

    if (
      paymentReducer.paymentdetails.totalPendingACHAmount +
        paymentReducer.paymentdetails.totalPendingCardAmount >
      0
    ) {
      setState((prev) => ({
        ...prev,
        pendingModal: true,
        isNextOpen: false,
        isPaymentPlusCont: false,
        isPayOffLoanCont: false,
        isPayOffOpen: false,
        isPaymentPlus: false,
      }));
    } else {
      setState((prev) => ({
        ...prev,
        isNextOpen: false,
        isPayOffOpen: true,
        pendingModal: false,
        isPaymentPlus: false,
        isPaymentPlusCont: false,
        isPayOffLoanCont: false,
      }));
    }
  };

  const fixedDecimalInput = (addOn: string) => {
    if (addOn !== "0") {
      const val = FixedTwoDigitDecimal(addOn);
      setState((prev) => ({ ...prev, addOn: val }));
    }
  };

  const handlePayOff = async () => {
    await retrivePendingTransactionAmount();
    if (
      paymentReducer.paymentdetails.totalPendingACHAmount +
        paymentReducer.paymentdetails.totalPendingCardAmount >
      0
    ) {
      setState((prev) => ({
        ...prev,
        pendingModal: true,
        isNextOpen: false,
        isPaymentPlusCont: false,
        isPayOffLoanCont: false,
        isPayOffOpen: false,
        isPaymentPlus: false,
      }));
    } else {
      setState((prev) => ({
        ...prev,
        isNextOpen: false,
        isPayOffOpen: true,
        pendingModal: false,
      }));
    }
  };

  const Reset = () => {
    setState((prev) => ({
      ...prev,
      isNextOpen: false,
      isPayOffOpen: false,
      isShow: false,
      isOpen: true,
      isPaymentPlus: false,
      pendingModal: false,
    }));
  };

  const payOffReset = () => {
    setState((prev) => ({
      ...prev,
      isNextOpen: false,
      isPayOffOpen: false,
      isShow: false,
      isOpen: true,
      isPaymentPlus: false,
      pendingModal: false,
      collapseView: true,
    }));
  };

  const ResetPaymentPlus = () => {
    setState((prev) => ({
      ...prev,
      isPaymentPlus: false,
      isNextOpen: false,
      isPayOffOpen: false,
      isShow: false,
      isOpen: true,
      addOn: 0,
      collapseView: true,
    }));
  };

  const closePayOffView = () => {
    setState((prev) => ({ ...prev, isNextOpen: false, isOpen: true }));
  };

  const checkPendingAmount = () => {
    retrivePendingTransactionAmount();
    if (
      paymentReducer.paymentdetails.totalPendingACHAmount +
        paymentReducer.paymentdetails.totalPendingCardAmount >
      0
    ) {
      setState((prev) => ({
        ...prev,
        pendingModal: true,
        isNextOpen: false,
        isPaymentPlusCont: false,
        isPayOffLoanCont: false,
        isPayOffOpen: false,
        isPaymentPlus: false,
      }));
    } else {
      setState((prev) => ({
        ...prev,
        isPayOffOpen: !prev.isPayOffOpen,
        pendingModal: false,
      }));
    }
  };

  const closePendingModal = () => {
    setState((prev) => ({
      ...prev,
      pendingModal: false,
      isPayOffOpen: true,
    }));
  };

  const setResetPlusSummary = () => {
    handlePlusSummary();
    setState((prev) => ({
      ...prev,
      isPaymentPlusCont: false,
      isPayOffLoanCont: false,
      isOpen: false,
      isPaymentPlus: true,
      isType: false,
      isContinue: false,
    }));
  };

  const setResetNextSummary = () => {
    handleNextSummart();
    setState((prev) => ({
      ...prev,
      isPayOffLoanCont: false,
      isPaymentPlusCont: false,
      isOpen: !prev.isOpen,
      isNextOpen: false,
      isPayOffOpen: true,
      isType: false,
      isContinue: false,
    }));
  };

  const renderPayOffLoanContinue = () => (
    <TouchableOpacity onPress={setResetNextSummary}>
      <Box
        backgroundColor="colorTheme.paymentTypePayOffCon"
        borderColor="colorTheme.bgColor"
        borderRadius={0}
        borderWidth={0}
        opacity={IS_LEVEL_UP ? 1 : 1}
        mt={8}
      >
        <HStack my={3} mx={3} style={{ justifyContent: "space-between" }}>
          <Text
            style={styles.nextPayment1}
            fontFamily="fontBrand.paymentTypeSelectNextGoodStanding"
            fontStyle="normal"
            fontWeight="700"
            color="colorTheme.PayOffLoanHeader"
            textTransform="uppercase"
            opacity={IS_LEVEL_UP ? 0.5 : 1}
          >
            {t("PayOffLoan")}{" "}
          </Text>
          <View>
            {paymentReducer.transactionDate ===
            paymentReducer.paymentdetails.loanDueDate ? (
              <Text
                style={styles.nextPayment1}
                fontFamily="fontBrand.paymentTypeSelectNextData"
                fontStyle="normal"
                opacity={IS_LEVEL_UP ? 0.5 : 1}
                fontWeight="700"
                textTransform="uppercase"
                color="colorTheme.PayOffLoanHeader"
              >
                $
                {thousandFormatter(
                  paymentReducer.paymentdetails.totalBalanceAmount.toFixed(2),
                )}
              </Text>
            ) : (
              <Text
                style={styles.nextPayment1}
                fontFamily="fontBrand.paymentTypeSelectNextData"
                fontStyle="normal"
                opacity={IS_LEVEL_UP ? 0.5 : 1}
                fontWeight="700"
                textTransform="uppercase"
                color="colorTheme.PayOffLoanHeader"
              >
                $
                {thousandFormatter(
                  (
                    paymentReducer.paymentdetails.totalBalanceAmount -
                    paymentReducer.paymentdetails.totalRebateAmount
                  ).toFixed(2),
                )}
              </Text>
            )}
          </View>
        </HStack>
        <Divider
          mt={1}
          height={Platform.OS === "android" ? 0.6 : isiPhoneLarge ? 0.6 : 0.8}
          alignSelf="center"
          width={"95%"}
          backgroundColor="colorTheme.paymentMethodInactiveDivider"
          mx={Platform.OS === "android" ? 0 : isiPhoneLarge ? 2 : 2}
        />
        <Stack mx={4}>
          <HStack pt={2} justifyContent="space-between">
            <View style={styles.nextPaymentView}>
              <Text
                style={styles.payOffLoan}
                color="colorTheme.paymentMethodInactiveBoxText"
                fontFamily="fontBrand.paymentTypeCurrentLoanBalance"
                fontStyle="normal"
                fontWeight="500"
                opacity={IS_LEVEL_UP ? 0.5 : 1}
              >
                {t("CurrentLoanBal")}
              </Text>
              <View style={{ paddingRight: 17 }}>
                <Text
                  style={styles.payOffLoanAmount}
                  color="colorTheme.paymentMethodInactiveBoxText"
                  fontFamily="fontBrand.paymentTypeSelectNextSubData"
                  fontStyle="normal"
                  opacity={IS_LEVEL_UP ? 0.5 : 1}
                  fontWeight="700"
                >
                  $
                  {thousandFormatter(
                    paymentReducer.paymentdetails.totalBalanceAmount.toFixed(2),
                  )}
                </Text>
              </View>
            </View>
          </HStack>
          <HStack pt={3} justifyContent="space-between">
            <View style={styles.nextPaymentView}>
              <Text
                style={styles.feeSaving}
                color="colorTheme.paymentTypeModalValuewhite"
                fontFamily="fontBrand.paymentTypeFeeSaving"
                fontStyle="normal"
                fontWeight="500"
                opacity={IS_LEVEL_UP ? 0.5 : 1}
              >
                {t("FeeSavings")}
              </Text>
              <View style={{ paddingRight: 17 }}>
                {paymentReducer.transactionDate ===
                paymentReducer.paymentdetails.loanDueDate ? (
                  <Text
                    style={styles.feeSavingValue}
                    color="colorTheme.paymentTypeModalValuewhite"
                    fontFamily="fontBrand.paymentTypeFeeSavingData"
                    fontStyle="normal"
                    fontWeight="700"
                    opacity={IS_LEVEL_UP ? 0.5 : 1}
                  >
                    - $0
                  </Text>
                ) : (
                  <Text
                    style={styles.feeSavingValue}
                    color="colorTheme.paymentTypeModalValuewhite"
                    fontFamily="fontBrand.paymentTypeFeeSavingData"
                    fontStyle="normal"
                    fontWeight="700"
                    opacity={IS_LEVEL_UP ? 0.5 : 1}
                  >
                    - $
                    {thousandFormatter(
                      paymentReducer.paymentdetails.totalRebateAmount.toFixed(
                        2,
                      ),
                    )}
                  </Text>
                )}
              </View>
            </View>
          </HStack>
          <Divider
            mt={3}
            height={Platform.OS === "android" ? 0.8 : isiPhoneLarge ? 0.6 : 0.6}
            alignSelf="center"
            width={"100%"}
            backgroundColor="colorTheme.paymentMethodInactiveDivider"
            mx={Platform.OS === "android" ? 0 : isiPhoneLarge ? 2 : 2}
          />
          <Stack mt={4} bottom={3}>
            <HStack justifyContent="space-between">
              <Text
                fontSize={
                  Platform.OS === "android" ? 16 : isiPhoneLarge ? 16 : 16
                }
                color="colorTheme.paymentMethodInactiveBoxText"
                fontFamily="fontBrand.paymentTypeFeeSaving"
                fontStyle="normal"
                fontWeight="700"
                alignSelf="flex-start"
                top={1}
                opacity={IS_LEVEL_UP ? 0.5 : 1}
              >
                {t("EstimatedPay")}
              </Text>

              {paymentReducer.transactionDate ===
              paymentReducer.paymentdetails.loanDueDate ? (
                <Text
                  style={styles.estimatePayValueInactive}
                  color="colorTheme.paymentMethodInactiveBoxText"
                  fontFamily="fontBrand.paymentTypeFeeSavingData"
                  fontStyle="normal"
                  fontWeight="700"
                  lineHeight={30}
                  marginRight={-0.5}
                  opacity={IS_LEVEL_UP ? 0.5 : 1}
                >
                  $
                  {thousandFormatter(
                    parseFloat(
                      paymentReducer.paymentdetails.totalBalanceAmount,
                    ).toFixed(2),
                  )}
                </Text>
              ) : (
                <Text
                  style={styles.estimatePayValueInactive}
                  color="colorTheme.paymentMethodInactiveBoxText"
                  fontFamily="fontBrand.paymentTypeFeeSavingData"
                  fontStyle="normal"
                  fontWeight="700"
                  lineHeight={30}
                  marginRight={-0.5}
                  opacity={IS_LEVEL_UP ? 0.5 : 1}
                >
                  $
                  {thousandFormatter(
                    (
                      paymentReducer.paymentdetails.totalBalanceAmount -
                      paymentReducer.paymentdetails.totalRebateAmount
                    ).toFixed(2),
                  )}
                </Text>
              )}
            </HStack>
          </Stack>
        </Stack>
      </Box>
    </TouchableOpacity>
  );

  const renderPaymentPlusContinue = () => (
    <TouchableOpacity style={{ marginTop: "6%" }} onPress={setResetPlusSummary}>
      <View
        style={styles.paymentPlusContMainView}
        backgroundColor="colorTheme.paymentMethodInactiveBoxBg"
        opacity={IS_LEVEL_UP ? 1 : 1}
      >
        <View style={{ paddingLeft: 8 }}>
          <Text
            alignSelf="flex-start"
            color="colorTheme.paymentMethodInactiveBoxText"
            fontWeight="500"
            fontFamily="fontBrand.paymentTypePaymentPlus"
            fontStyle="normal"
            style={styles.paymentPlusHeader}
            opacity={IS_LEVEL_UP ? 0.5 : 1}
          >
            {t("PaymentPlus")}
            {"  "}
          </Text>
        </View>
        <View>
          <View style={styles.paymentPlusContHeaderView}>
            <View style={{ paddingTop: 2, marginRight: 4 }}>
              <Text
                alignSelf="flex-start"
                color="colorTheme.paymentMethodInactiveBoxText"
                fontWeight="500"
                fontFamily="fontBrand.paymentTypePaymentPlusAmount"
                fontStyle="normal"
                style={styles.paymentPlusHeader}
                opacity={IS_LEVEL_UP ? 0.5 : 1}
              >
                {" "}
                $
                {thousandFormatter(
                  parseFloat(
                    paymentReducer.paymentdetails.totalCurrentAmountDue,
                  ).toFixed(2),
                )}{" "}
                +{" "}
                {thousandFormatter(
                  parseFloat(paymentReducer.additionalAmount).toFixed(2),
                )}
              </Text>
            </View>
            <View style={{ paddingTop: 5 }}>
              <Pressable onPress={setResetPlusSummary}>
                <Image
                  source={imageData.debitDropDownIcon}
                  alt="photo"
                  color="colorTheme.paymentMethodInactiveBoxText"
                  style={{
                    height: height * 0.015,
                    width: 18,
                    resizeMode: "contain",
                    marginTop: IS_MAX_LEND
                      ? Platform.OS === "android"
                        ? 0
                        : 0
                      : Platform.OS === "android"
                        ? 4
                        : 0,
                    marginRight: 10,
                  }}
                />
              </Pressable>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderNextPaymentOption = () => (
    <View style={styles.NextpayAccordionStyle}>
      <View style={styles.AccordionStyle}>
        <TouchableOpacity onPress={Reset}>
          <View
            style={styles.AccordionSummary}
            backgroundColor="colorTheme.paymentTypeNextModalBG"
          >
            <Text
              mx={4}
              color="colorTheme.paymentTypeNextModalText"
              fontWeight="bold"
              fontFamily="fontBrand.paymentDetailsSubTitle"
              fontStyle="normal"
              textTransform="uppercase"
              style={styles.nextPaymentTitle}
            >
              {t("NextPayment")}
            </Text>
            <View
              style={{
                flexDirection: "row",
                marginVertical: 12,
                width:
                  Platform.OS === "android"
                    ? "35%"
                    : isiPhoneLarge
                      ? "35%"
                      : "40%",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Text
                ml={IS_MAX_LEND ? (Platform.OS === "android" ? 0 : 4) : 4}
                fontWeight="bold"
                fontFamily="fontBrand.paymentTypeSelectNextData"
                fontStyle="normal"
                color="colorTheme.paymentTypeModalValue"
                fontSize={18}
              >
                $
                {thousandFormatter(
                  paymentReducer.paymentdetails.totalCurrentAmountDue.toFixed(
                    2,
                  ),
                )}
              </Text>
              <Pressable mr={4} onPress={onNextClose}>
                <Image
                  source={imageData.arrowUpIcon}
                  alt="photo"
                  style={{
                    height: height * 0.015,
                    width: IS_LEVEL_UP ? 18 : 20,
                    resizeMode: "contain",
                  }}
                />
              </Pressable>
            </View>
          </View>
        </TouchableOpacity>
        <View
          style={styles.AccordionNextPayoff}
          backgroundColor="colorTheme.paymentTypeNextModalBGLower"
        >
          <Stack>
            <Center marginY={3} mx={3}>
              <Image
                source={imageData.Exclamation}
                style={{
                  resizeMode: "contain",
                  marginBottom: 5,
                }}
              />
              <Text
                style={styles.regularText}
                color="colorTheme.paymentTypeNextModalText"
                fontFamily="fontBrand.paymentTypeNextPaymentDescription"
                fontStyle="normal"
                fontWeight="400"
                textAlign="center"
              >
                {t("RegularPay")} $
                {thousandFormatter(
                  paymentReducer.paymentdetails.totalCurrentAmountDue.toFixed(
                    2,
                  ),
                )}{" "}
                {t("RegularPayment")}
              </Text>
            </Center>
            <HStack marginY={3} justifyContent="space-evenly">
              <TouchableOpacity onPress={handlePayOff}>
                <View
                  borderColor="colorTheme.seeOffColor"
                  style={{
                    height: 25,
                    justifyContent: "center",
                    alignSelf: "center",
                    paddingLeft: 15,
                    paddingRight: 15,
                    borderWidth: 1,
                  }}
                >
                  <Text
                    color="colorTheme.seeOffColor"
                    textTransform={"uppercase"}
                    fontSize={14}
                    fontWeight="700"
                  >
                    {t("seeOff")}
                  </Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity onPress={closePayOffView}>
                <View
                  backgroundColor="colorTheme.closeButtonColor"
                  style={{
                    height: 25,
                    justifyContent: "center",
                    alignSelf: "center",
                    paddingLeft: 15,
                    paddingRight: 15,
                  }}
                >
                  <Text
                    color="colorTheme.white"
                    fontWeight="700"
                    textTransform={"uppercase"}
                    fontSize={14}
                  >
                    {"Close"}
                  </Text>
                </View>
              </TouchableOpacity>
            </HStack>
          </Stack>
        </View>
      </View>
    </View>
  );

  const renderPendingTransactionPopup = () => (
    <View style={styles.AccordionStyle}>
      <View style={styles.AccordionStyle}>
        <View
          style={styles.AccordionNextPayoff}
          backgroundColor="colorTheme.paymentTypeNextModalBG"
        >
          <Stack>
            {state.transactionStausCode === "S" && (
              <Center marginY={3} mx={3}>
                <Image
                  source={imageData.Exclamation}
                  style={{
                    resizeMode: "contain",
                    marginBottom: 5,
                  }}
                />
                <Text
                  style={styles.regularText}
                  color="colorTheme.paymentTypeNextModalText"
                  fontFamily="fontBrand.paymentTypeNextPaymentDescription"
                  fontStyle="normal"
                  fontWeight="bold"
                  textAlign="center"
                  textTransform="uppercase"
                >
                  {t("PendingTransactionPay")} $
                  {thousandFormatter(
                    (
                      paymentReducer.paymentdetails.totalPendingACHAmount +
                      paymentReducer.paymentdetails.totalPendingCardAmount
                    ).toFixed(2),
                  )}{" "}
                  {t("PendingTransactionAmount")}
                </Text>
                <Text
                  style={styles.subTextWithS}
                  color="colorTheme.paymentTypeNextModalText"
                  fontFamily="fontBrand.paymentTypeNextPaymentDescription"
                  fontStyle="italic"
                  fontWeight="bold"
                  textAlign="center"
                  top={4}
                >
                  {t("PendingTransactionAmountNote")}
                </Text>
              </Center>
            )}
            {state.transactionStausCode === "P" && (
              <Center marginY={3} mx={3}>
                <Image
                  source={imageData.Exclamation}
                  style={{
                    resizeMode: "contain",
                    marginBottom: 5,
                  }}
                />
                <Text
                  style={styles.regularText}
                  color="colorTheme.paymentTypeNextModalText"
                  fontFamily="fontBrand.paymentTypeNextPaymentDescription"
                  fontStyle="normal"
                  fontWeight="bold"
                  textAlign="center"
                  textTransform="uppercase"
                >
                  {t("PendingTransactionCancelledPay")} $
                  {thousandFormatter(
                    (
                      paymentReducer.paymentdetails.totalPendingACHAmount +
                      paymentReducer.paymentdetails.totalPendingCardAmount
                    ).toFixed(2),
                  )}{" "}
                  {t("on")}{" "}
                  {Moment(
                    paymentReducer.paymentdetails.loanDueDate.toLocaleString(),
                  ).format("MM/DD/YY")}
                  .
                </Text>
                <Text
                  style={styles.subTextWithP}
                  color="colorTheme.paymentTypeNextModalText"
                  fontFamily="fontBrand.paymentTypeNextPaymentDescription"
                  fontStyle="italic"
                  fontWeight="bold"
                  textAlign="center"
                  textTransform="uppercase"
                  top={3}
                >
                  {t("PendingTransactionCancelledPaySchedule")}
                </Text>
                <Text
                  style={styles.regularText}
                  color="colorTheme.paymentTypeNextModalText"
                  fontFamily="fontBrand.paymentTypeNextPaymentDescription"
                  fontStyle="normal"
                  fontWeight="bold"
                  textAlign="center"
                  top={6}
                >
                  {t("cancelPayment")}
                </Text>
              </Center>
            )}

            <HStack marginY={3} justifyContent="space-evenly">
              {state.transactionStausCode === "P" && (
                <TouchableOpacity onPress={deletePendingTransaction}>
                  <Text
                    fontSize={20}
                    fontWeight="700"
                    color="colorTheme.loanSchNum"
                    textDecorationColor="colorTheme.loanSchNum"
                    paddingTop={4}
                  >
                    {t("yes")}
                  </Text>
                </TouchableOpacity>
              )}

              {state.transactionStausCode === "P" && (
                <TouchableOpacity onPress={Reset}>
                  <Text
                    fontSize={20}
                    fontWeight="700"
                    color="colorTheme.loanSchNum"
                    textDecorationColor="colorTheme.loanSchNum"
                    paddingTop={4}
                  >
                    {t("no")}
                  </Text>
                </TouchableOpacity>
              )}

              {state.transactionStausCode === "S" && (
                <TouchableOpacity onPress={closePendingModal}>
                  <Text
                    fontSize={20}
                    fontWeight="700"
                    color="colorTheme.loanSchNum"
                    textDecorationColor="colorTheme.loanSchNum"
                    paddingTop={4}
                  >
                    {t("OK")}
                  </Text>
                </TouchableOpacity>
              )}
            </HStack>
          </Stack>
        </View>
      </View>
    </View>
  );

  const renderPayOffLoanDetails = () => (
    <View>
      <View style={styles.AccordionPayoffStyle}>
        <View style={styles.AccordionPayoffStyle}>
          <TouchableOpacity onPress={Reset}>
            <View
              flexDirection="row"
              justifyContent="space-between"
              style={styles.AccordionSummary}
              backgroundColor="colorTheme.paymentTypeNextModalBG"
              borderBottomColor="colorTheme.paymentTypeExpandSelect"
            >
              <Text
                style={styles.payOffLoanTitle}
                mx={3}
                my={3}
                fontFamily="fontBrand.paymentTypeSelectNextGoodStanding"
                fontStyle="normal"
                fontWeight="700"
                textTransform="uppercase"
                color="colorTheme.paymentTypeNextModalText"
              >
                {t("PayOffLoan")}{" "}
              </Text>
              <HStack space={2}>
                {paymentReducer.transactionDate ===
                paymentReducer.paymentdetails.loanDueDate ? (
                  <Text
                    style={styles.payOffValue}
                    fontFamily="fontBrand.paymentTypeSelectNextData"
                    fontStyle="normal"
                    mx={2}
                    my={2}
                    fontWeight="700"
                    textTransform="uppercase"
                    marginLeft={12}
                    color="colorTheme.paymentTypeModalValue"
                  >
                    $
                    {thousandFormatter(
                      paymentReducer.paymentdetails.totalBalanceAmount.toFixed(
                        2,
                      ),
                    )}
                  </Text>
                ) : (
                  <Text
                    style={styles.payOffValue}
                    fontFamily="fontBrand.paymentTypeSelectNextData"
                    fontStyle="normal"
                    mx={2}
                    my={2}
                    fontWeight="700"
                    textTransform="uppercase"
                    marginLeft={12}
                    color="colorTheme.paymentTypeModalValue"
                  >
                    $
                    {thousandFormatter(
                      (
                        paymentReducer.paymentdetails.totalBalanceAmount -
                        paymentReducer.paymentdetails.totalRebateAmount
                      ).toFixed(2),
                    )}
                  </Text>
                )}
                <Pressable
                  mt={IS_MAX_LEND ? (Platform.OS === "android" ? 4 : 3.5) : 3.5}
                  marginRight={4}
                >
                  <Image
                    source={imageData.arrowUpIcon}
                    alt="photo"
                    style={{
                      height: height * 0.015,
                      width: IS_LEVEL_UP ? 18 : 20,
                      resizeMode: "contain",
                    }}
                  />
                </Pressable>
              </HStack>
            </View>
          </TouchableOpacity>

          <View style={styles.AccordionReset} backgroundColor="transparent">
            <Stack mx={3}>
              <HStack mt={3} justifyContent="space-between">
                <View
                  style={{
                    width: width - 38,
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={styles.payOffLoan}
                    color="colorTheme.paymentTypeNextExpandText"
                    fontFamily="fontBrand.paymentTypeCurrentLoanBalance"
                    fontStyle="normal"
                    fontWeight="500"
                  >
                    {t("CurrentLoanBal")}
                  </Text>
                  <View style={{ paddingRight: 12 }}>
                    <Text
                      style={styles.payOffLoanAmount}
                      color="colorTheme.paymentTypeNextExpandText"
                      fontFamily="fontBrand.paymentTypeSelectNextSubData"
                      fontStyle="italic"
                      fontWeight="700"
                    >
                      $
                      {thousandFormatter(
                        paymentReducer.paymentdetails.totalBalanceAmount.toFixed(
                          2,
                        ),
                      )}
                    </Text>
                  </View>
                </View>
              </HStack>

              <HStack mt={3} justifyContent="space-between">
                <View
                  style={{
                    width: width - 38,
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={styles.feeSaving}
                    color="colorTheme.paymentTypeNextExpandTextFee"
                    fontFamily="fontBrand.paymentTypeFeeSaving"
                    fontStyle="normal"
                    fontWeight="500"
                  >
                    {t("FeeSavings")}
                  </Text>
                  <View style={{ paddingRight: 12 }}>
                    {paymentReducer.transactionDate ===
                    paymentReducer.paymentdetails.loanDueDate ? (
                      <Text
                        style={styles.feeSavingValue}
                        color="colorTheme.paymentTypeNextExpandTextFee"
                        fontFamily="fontBrand.paymentTypeFeeSavingData"
                        fontStyle="italic"
                        fontWeight="700"
                      >
                        - $0
                      </Text>
                    ) : (
                      <Text
                        style={styles.feeSavingValue}
                        color="colorTheme.paymentTypeNextExpandTextFee"
                        fontFamily="fontBrand.paymentTypeFeeSavingData"
                        fontStyle="italic"
                        fontWeight="700"
                      >
                        - $
                        {thousandFormatter(
                          paymentReducer.paymentdetails.totalRebateAmount.toFixed(
                            2,
                          ),
                        )}
                      </Text>
                    )}
                  </View>
                </View>
              </HStack>

              <Divider
                mt={2}
                width={"100%"}
                height={height * 0.0015}
                orientation="horizontal"
                alignSelf="center"
                backgroundColor="colorTheme.reviewDivider1"
              />
              <HStack mt={2} justifyContent="space-between">
                <Text
                  color="colorTheme.paymentTypeNextExpandText"
                  fontFamily="fontBrand.paymentTypeEstimatedPay"
                  fontStyle="normal"
                  fontWeight="700"
                  mt={1}
                  fontSize={
                    Platform.OS === "android" ? 16 : isiPhoneLarge ? 16 : 16
                  }
                >
                  {t("EstimatedPay")}
                </Text>

                {paymentReducer.transactionDate ===
                paymentReducer.paymentdetails.loanDueDate ? (
                  <Text
                    style={styles.estimatePayValue}
                    color="colorTheme.paymentTypeNextExpandText"
                    fontFamily="fontBrand.paymentTypeFeeSavingData"
                    fontStyle="normal"
                    fontWeight="bold"
                    lineHeight={30}
                    marginRight={-0.5}
                  >
                    $
                    {thousandFormatter(
                      paymentReducer.paymentdetails.totalBalanceAmount.toFixed(
                        2,
                      ),
                    )}
                  </Text>
                ) : (
                  <Text
                    style={styles.estimatePayValue}
                    color="colorTheme.paymentTypeNextExpandText"
                    fontFamily="fontBrand.paymentTypeFeeSavingData"
                    fontStyle="normal"
                    fontWeight="700"
                    lineHeight={30}
                    marginRight={-0.5}
                  >
                    $
                    {thousandFormatter(
                      (
                        paymentReducer.paymentdetails.totalBalanceAmount -
                        paymentReducer.paymentdetails.totalRebateAmount
                      ).toFixed(2),
                    )}
                  </Text>
                )}
              </HStack>

              <View
                style={{
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  height: height * 0.16,
                }}
              >
                <TouchableOpacity onPress={payOffLoanContinue}>
                  <ActivePaymentButton fromParent={state.btnName} />
                </TouchableOpacity>
                <TouchableOpacity onPress={payOffReset}>
                  <Text
                    marginTop="2"
                    fontSize={15}
                    fontFamily="fontBrand.paymentTypeCancel"
                    fontStyle="normal"
                    fontWeight="700"
                    color="colorTheme.paymentMethodCancel"
                    textDecorationLine="underline"
                    textDecorationColor="colorTheme.paymentMethodCancel"
                  >
                    {t("Cancel")}
                  </Text>
                </TouchableOpacity>
              </View>
            </Stack>
          </View>
        </View>
      </View>
    </View>
  );

  const renderPaymentPlusSection = () => (
    <View>
      <View style={styles.AccordionPayoffStyle}>
        <TouchableOpacity onPress={Reset}>
          <View
            justifyContent="space-between"
            flexDirection="row"
            style={styles.AccordionSummary}
            backgroundColor="colorTheme.paymentTypeNextModalBG"
          >
            <Box
              style={{
                height: "auto",
                width: width * 0.928,
                justifyContent: "space-between",
                flexDirection: "row",
              }}
            >
              <Text
                my={3}
                mx={3}
                fontSize={
                  Platform.OS === "android" ? 17 : isiPhoneLarge ? 17 : 15
                }
                fontFamily="fontBrand.paymentTypeSelectNext"
                fontStyle="normal"
                fontWeight="700"
                textTransform="uppercase"
                color="colorTheme.paymentTypeNextModalText"
              >
                {t("PaymentPlus")}
              </Text>
              <View
                style={{
                  flexDirection: "row",
                  height: "auto",
                  width: IS_MAX_LEND
                    ? Platform.OS === "android"
                      ? "45%"
                      : isiPhoneLarge
                        ? "40%"
                        : "45%"
                    : Platform.OS === "android"
                      ? "40%"
                      : isiPhoneLarge
                        ? "40%"
                        : "45%",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Text
                  style={styles.selectOption}
                  fontFamily="fontBrand.paymentTypeSelectNextData"
                  fontStyle="normal"
                  fontWeight="700"
                  textTransform="uppercase"
                  color="colorTheme.paymentTypeModalValue"
                >
                  $
                  {thousandFormatter(
                    parseFloat(
                      paymentReducer.paymentdetails.totalCurrentAmountDue,
                    ).toFixed(2),
                  )}{" "}
                  <Text
                    color="colorTheme.paymentTypeDoller"
                    fontWeight="700"
                    fontSize={18}
                  >
                    {" "}
                    + $${" "}
                  </Text>
                </Text>
                <Pressable mr={1}>
                  <Image
                    source={imageData.arrowUpIcon}
                    alt="photo"
                    style={{
                      height: height * 0.015,
                      width: IS_LEVEL_UP ? 18 : 20,
                      resizeMode: "contain",
                      marginTop: Platform.OS === "android" ? 4 : 0,
                      right: Platform.OS === "android" ? 4 : 4,
                    }}
                  />
                </Pressable>
              </View>
            </Box>
          </View>
        </TouchableOpacity>
        <View style={styles.AccordionReset} backgroundColor="transparent">
          <Stack mt={3} mx={1}>
            <Text
              style={styles.enterAmountText}
              fontFamily="fontBrand.paymentTypeSelectNextSubData"
              fontStyle="normal"
              fontWeight="400"
              color="colorTheme.paymentTypeExpandText1"
            >
              {t("EnterAmount")} $
              {thousandFormatter(
                (
                  paymentReducer.paymentdetails.totalBalanceAmount -
                  paymentReducer.paymentdetails.totalCurrentAmountDue -
                  paymentReducer.paymentdetails.minPrinOnlyBalanceAmount
                ).toFixed(2),
              )}
              .
            </Text>
            <HStack pt={4} justifyContent="space-between">
              <Text
                style={styles.nextPaymentAmt}
                color="colorTheme.paymentTypeExpandText1"
                fontFamily="fontBrand.paymentTypePlusNextAmount"
                fontStyle="normal"
                fontWeight="400"
              >
                {t("NextPaymentAmt")}
              </Text>
              <Text
                style={styles.paymentPlusValue}
                color="colorTheme.paymentTypeExpandText1"
                fontFamily="fontBrand.paymentTypeSelectNextSubData"
                fontStyle="italic"
                alignSelf="center"
              >
                $
                {thousandFormatter(
                  paymentReducer.paymentdetails.totalCurrentAmountDue.toFixed(
                    2,
                  ),
                )}
              </Text>
            </HStack>
            <Stack>
              <HStack
                mt={3}
                flexDirection="row"
                alignItems="center"
                justifyContent="space-between"
              >
                <Text
                  style={styles.additionalAmt}
                  color="colorTheme.paymentTypeNextExpandTextFee"
                  fontFamily="fontBrand.paymentTypePlusNextAmount"
                  fontStyle="normal"
                  fontWeight="600"
                >
                  {t("AdditionalAmt")}
                </Text>

                <Text
                  color="colorTheme.paymentTypePlusSign"
                  fontSize={22}
                  fontWeight="700"
                >
                  +
                </Text>

                <HStack
                  style={styles.dollertextView}
                  alignItems="center"
                  borderColor="colorTheme.paymentTypePlusTextInput"
                  backgroundColor="colorTheme.paymentTypePlusTextInputBG"
                >
                  {state.addOn > 0 && (
                    <Text
                      fontSize={
                        Platform.OS === "android"
                          ? 18
                          : height === 926
                            ? 22
                            : 20
                      }
                      color="colorTheme.paymentTypeDoller"
                      fontFamily="fontBrand.paymentTypeAdditionalAmount"
                      fontStyle="italic"
                      fontWeight="700"
                      alignSelf="center"
                      left={Platform.OS === "android" ? 2 : 1}
                      top={
                        Platform.OS === "android"
                          ? 0
                          : height === 926
                            ? 0.8
                            : isiPhoneLarge
                              ? 0
                              : -1
                      }
                    >
                      $
                    </Text>
                  )}
                  <TextInput
                    style={styles.inputStyle1}
                    onChangeText={validateAmount}
                    value={state.addOn.toString()}
                    top={Platform.OS === "android" ? 1 : 0}
                    placeholder="$0.00"
                    placeholderTextColor={textInputPlaceHolderColor}
                    textAlign="right"
                    autoCapitalize="none"
                    keyboardType="decimal-pad"
                    returnKeyType="next"
                    clearButtonMode="always"
                    underlineColorAndroid="#f000"
                    blurOnSubmit={false}
                    selectionColor={IS_LEVEL_UP ? "1E4547" : "yellow"}
                    onSubmitEditing={() =>
                      fixedDecimalInput(state.addOn.toString())
                    }
                    fontWeight="700"
                    fontStyle="italic"
                  />
                </HStack>
              </HStack>
              <Divider
                mt={2}
                height={height * 0.0015}
                orientation="horizontal"
                backgroundColor="colorTheme.dividerColor"
              />
            </Stack>
            <Stack mt={2} />
            <Stack my={2}>
              <HStack justifyContent="space-between">
                <View style={styles.totalPaymentView}>
                  <View>
                    <Text
                      color="colorTheme.paymentTypeNextExpandText"
                      fontFamily="fontBrand.paymentTypeTotalPayment"
                      fontStyle="normal"
                      fontWeight="700"
                      alignSelf="flex-start"
                      fontSize={
                        Platform.OS === "android" ? 18 : isiPhoneLarge ? 18 : 16
                      }
                    >
                      {t("TotalPayment")}
                    </Text>
                  </View>
                  <Text
                    style={styles.totalAmountValue}
                    color="colorTheme.paymentTypeNextExpandText"
                    fontFamily="fontBrand.paymentTypePlusTotalAmount"
                    fontStyle="normal"
                    fontWeight="700"
                    right={
                      Platform.OS === "android" ? 0 : isiPhoneLarge ? 3 : 2
                    }
                  >
                    ${thousandFormatter(state.totalPaymentAmount.toFixed(2))}
                  </Text>
                </View>
              </HStack>
            </Stack>

            <View
              style={{
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                height: height * 0.1,
              }}
            >
              {state.addOn > 0 ? (
                <TouchableOpacity onPress={paymentPlusContinue}>
                  <ActivePaymentButton fromParent={state.btnName} />
                </TouchableOpacity>
              ) : (
                <DeactivePaymentButton fromParent={state.btnName} />
              )}
              <TouchableOpacity onPress={ResetPaymentPlus}>
                <Text
                  marginTop="2"
                  fontSize={15}
                  fontFamily="fontBrand.paymentTypeCancel"
                  fontStyle="normal"
                  fontWeight="700"
                  color="colorTheme.paymentMethodCancel"
                  textDecorationLine="underline"
                  textDecorationColor="colorTheme.paymentMethodCancel"
                >
                  {t("Cancel")}
                </Text>
              </TouchableOpacity>
            </View>
          </Stack>
        </View>
      </View>
    </View>
  );

  const renderInactiveView = () => (
    <View>
      <PaymentTitle
        displayText="PaymentType"
        isInActive={true}
        titleIndex={2}
      />
      {state.collapseView && (
        <SelectOptionDropDown
          isInActive={true}
          onDropdownPress={() => setState({ ...state, isType: true })}
          borderWidth={0.5}
          showDivider={false}
          imageIcon={imageData.dropdownWhiteIcon}
          displayText={"SelectOption"}
          textColor={"colorTheme.paymentTypeSelectText"}
          topMargin={15}
        />
      )}

      {state.isPayOffLoanCont && renderPayOffLoanContinue()}
      {state.isPaymentPlusCont && renderPaymentPlusContinue()}
    </View>
  );

  const renderActiveView = () => (
    <Stack>
      <PaymentTitle
        displayText="PaymentType"
        isInActive={false}
        titleIndex={2}
      />

      <Box>
        {state.isPayOffOpen && (
          <Stack mx={1}>
            <Text
              color="colorTheme.paymentTypeExpandText1"
              fontStyle="normal"
              fontFamily="fontBrand.paymentTypeSelectNextSubData"
              fontWeight="400"
              style={styles.paymentPlusText}
            >
              {t("PayoffAmonut")}{" "}
              {!state.isShow && (
                <Text
                  onPress={() => setState({ ...state, isShow: !state.isShow })}
                  textDecorationLine="underline"
                  color="colorTheme.paymentTypeMoreText"
                  textDecorationColor="colorTheme.paymentTypeMoreText"
                  fontFamily="fontBrand.paymentTypeMoreLesDescription"
                  fontStyle="normal"
                >
                  {t("More")}
                </Text>
              )}
              {state.isPayOffOpen && state.isShow && (
                <Text
                  fontWeight="400"
                  fontFamily="fontBrand.paymentTypeMoreLesDescription"
                  fontStyle="normal"
                  color="colorTheme.paymentTypeExpandText1"
                  style={styles.paymentPlusText}
                >
                  {t("ChangeAmount")}{" "}
                  <Text
                    onPress={() =>
                      setState({ ...state, isShow: !state.isShow })
                    }
                    color="colorTheme.paymentTypeMoreText"
                    textDecorationLine="underline"
                    textDecorationColor="colorTheme.paymentTypeMoreText"
                    fontFamily="fontBrand.paymentTypeMoreLesDescription"
                    fontStyle="normal"
                  >
                    {t("less")}
                  </Text>
                </Text>
              )}
            </Text>
          </Stack>
        )}

        {state.isPaymentPlus && (
          <Stack mx={1}>
            <Text
              fontWeight="400"
              fontFamily="fontBrand.paymentTypeMoreLesDescription"
              fontStyle="normal"
              color="colorTheme.paymentTypeExpandText1"
              style={styles.paymentPlusText}
            >
              {t("PaymentPlusLoan")}{" "}
              {!state.isShow && (
                <Text
                  textDecorationLine="underline"
                  onPress={() => setState({ ...state, isShow: !state.isShow })}
                  textDecorationColor="colorTheme.paymentTypeMoreText"
                  color="colorTheme.paymentTypeMoreText"
                  fontStyle="normal"
                >
                  {t("More")}
                </Text>
              )}
              {state.isPaymentPlus && state.isShow && (
                <Text
                  fontWeight="400"
                  fontFamily="fontBrand.paymentTypeMoreLesDescription"
                  fontStyle="normal"
                  color="colorTheme.paymentTypeExpandText1"
                  style={styles.paymentPlusText}
                >
                  {t("AdditionalAmount")}{" "}
                  <Text
                    textDecorationLine="underline"
                    onPress={() =>
                      setState({ ...state, isShow: !state.isShow })
                    }
                    textDecorationColor="colorTheme.paymentTypeMoreText"
                    color="colorTheme.paymentTypeMoreText"
                    fontStyle="normal"
                  >
                    {t("less")}
                  </Text>
                </Text>
              )}
            </Text>
          </Stack>
        )}

        {state.collapseView && (
          <TouchableOpacity
            onPress={() =>
              setState({ ...state, collapseView: !state.collapseView })
            }
          >
            <View
              style={styles.collapsenextOptionAccordionSummary}
              backgroundColor="colorTheme.paymentTypeExpandSelectBG"
              borderBottomColor="colorTheme.paymentTypeExpandSelectBG"
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-evenly",
                  alignItems: "center",
                  width: Dimensions.get("window").width - 25,
                }}
              >
                <View
                  style={{
                    height: height * 0.052,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={styles.selectOption}
                    fontFamily="fontBrand.paymentTypeSelectInactive"
                    fontStyle="normal"
                    fontWeight="700"
                    color="colorTheme.paymentTypeExpandSelect"
                  >
                    {t("SelectOption")}
                  </Text>
                </View>
                <View style={styles.cancelClickedArrow}>
                  <Image
                    source={imageData.DropDownOrange}
                    alt="photo"
                    style={styles.dropdownImage}
                  />
                </View>
              </View>
            </View>
          </TouchableOpacity>
        )}

        {(!state.isPayOffLoanCont && !state.isPaymentPlusCont) ||
        payOffScreenStatus ||
        paymentTypeStatus ||
        payPlusScreenSummary
          ? !state.isNextOpen &&
            !state.isPayOffOpen &&
            !state.isPaymentPlus &&
            !state.pendingModal &&
            !state.collapseView && (
              <View style={styles.PaymentTypeAccordionStyle}>
                <View>
                  <View
                    style={styles.nextOptionAccordionSummary}
                    backgroundColor="colorTheme.paymentTypeExpandSelectBG"
                    borderBottomColor="colorTheme.paymentTypeExpandSelectBG"
                  >
                    <Text
                      style={styles.selectOption}
                      fontFamily="fontBrand.paymentTypeSelectInactive"
                      fontStyle="normal"
                      fontWeight="700"
                      color="colorTheme.paymentTypeExpandSelect"
                    >
                      {t("SelectOption")}
                    </Text>
                  </View>

                  <View
                    style={styles.AccordionSummaryDetail}
                    height={
                      paymentReducer.paymentdetails.pendingACHTransactions ===
                        null &&
                      paymentReducer.paymentdetails.pendingCardTransactions ===
                        null &&
                      paymentReducer.paymentdetails.totalCurrentAmountDue !==
                        paymentReducer.paymentdetails.totalBalanceAmount
                        ? height * 0.23
                        : height * 0.15
                    }
                    borderColor="colorTheme.paymentTypePlusTextInputBG"
                    backgroundColor="colorTheme.paymentTypeExpandBoxBG"
                  >
                    <TouchableOpacity
                      onPress={() =>
                        setState({ ...state, isNextOpen: !state.isNextOpen })
                      }
                    >
                      <Box
                        style={{
                          height: height * 0.075,
                          width: width * 0.928,
                          flexDirection: "row",
                        }}
                      >
                        <View
                          style={{
                            width: width * 0.5,
                            justifyContent: "center",
                            alignItems: "flex-start",
                            paddingLeft: 20,
                          }}
                        >
                          <Text
                            fontWeight="700"
                            fontFamily={
                              "fontBrand.paymentTypeSelectNextGoodStanding"
                            }
                            color="colorTheme.paymentTypeExpandText"
                            fontStyle="normal"
                            style={styles.AccordionDetailTitle}
                          >
                            {t("NextPayment")}:
                          </Text>
                        </View>
                        <View
                          style={{
                            width: width * 0.428,
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "flex-start",
                          }}
                        >
                          <Text
                            color="colorTheme.paymentTypeExpandData"
                            fontWeight="700"
                            fontFamily="fontBrand.paymentTypeSelectNextData"
                            fontStyle="normal"
                            style={styles.AccordionDetailValue}
                          >
                            ${" "}
                            {thousandFormatter(
                              paymentReducer.paymentdetails.totalCurrentAmountDue.toFixed(
                                2,
                              ),
                            )}
                          </Text>
                          <Text
                            fontStyle="italic"
                            fontWeight="400"
                            fontFamily="fontBrand.paymentTypeSelectNextSubData"
                            color="colorTheme.white"
                            style={styles.dueText}
                          >
                            {t("DueOn")} {state.dueDate}
                          </Text>
                        </View>
                      </Box>
                      <Divider
                        height={height * 0.0015}
                        orientation="horizontal"
                        backgroundColor="colorTheme.dividerColor"
                      />
                    </TouchableOpacity>
                    {paymentReducer.paymentdetails.pendingACHTransactions ===
                      null &&
                      paymentReducer.paymentdetails.pendingCardTransactions ===
                        null &&
                      paymentReducer.paymentdetails.totalCurrentAmountDue !==
                        paymentReducer.paymentdetails.totalBalanceAmount && (
                        <TouchableOpacity
                          onPress={() =>
                            setState({
                              ...state,
                              isPaymentPlus: !state.isPaymentPlus,
                            })
                          }
                        >
                          <Box
                            style={{
                              height: height * 0.075,
                              width: width * 0.928,
                              flexDirection: "row",
                            }}
                          >
                            <View
                              style={{
                                width: width * 0.5,
                                justifyContent: "center",
                                alignItems: "flex-start",
                                paddingLeft: 20,
                              }}
                            >
                              <Text
                                fontWeight="700"
                                fontFamily={
                                  "fontBrand.paymentTypeSelectNextGoodStanding"
                                }
                                fontStyle="normal"
                                color="colorTheme.paymentTypeExpandText"
                                style={styles.AccordionDetailTitle}
                              >
                                {t("PaymentPlus")}:
                              </Text>
                            </View>
                            <View
                              style={{
                                width: width * 0.428,
                                flexDirection: "column",
                                justifyContent: "center",
                                alignItems: "flex-start",
                              }}
                            >
                              <Text
                                fontWeight="700"
                                fontFamily="fontBrand.paymentTypeSelectNextData"
                                fontStyle="normal"
                                color="colorTheme.paymentTypeExpandData"
                                style={styles.AccordionDetailValue}
                              >
                                ${" "}
                                {thousandFormatter(
                                  paymentReducer.paymentdetails.totalCurrentAmountDue.toFixed(
                                    2,
                                  ),
                                )}{" "}
                              </Text>
                              <Text
                                fontWeight="400"
                                fontFamily={
                                  "fontBrand.paymentTypeSelectNextSubData"
                                }
                                fontStyle="italic"
                                color="colorTheme.white"
                                style={styles.AccordionDetailValue}
                              >
                                + {t("Additional")} $$
                              </Text>
                            </View>
                          </Box>
                          <Divider
                            height={height * 0.0015}
                            orientation="horizontal"
                            backgroundColor="colorTheme.dividerColor"
                          />
                        </TouchableOpacity>
                      )}

                    <TouchableOpacity onPress={checkPendingAmount}>
                      <Box
                        style={{
                          height: height * 0.075,
                          width: width * 0.928,
                          flexDirection: "row",
                          alignItems: "center",
                        }}
                      >
                        <View
                          style={{
                            width: width * 0.5,
                            justifyContent: "center",
                            alignItems: "flex-start",
                            paddingLeft: 20,
                          }}
                        >
                          <Text
                            fontWeight="700"
                            fontFamily={
                              "fontBrand.paymentTypeSelectNextGoodStanding"
                            }
                            fontStyle="normal"
                            color="colorTheme.paymentTypeExpandText"
                            style={styles.AccordionDetailTitle}
                          >
                            {t("PayOffLoan")}:
                          </Text>
                        </View>
                        <View
                          style={{
                            width: width * 0.428,
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "flex-start",
                          }}
                        >
                          <Text
                            fontWeight="700"
                            fontFamily="fontBrand.paymentTypeSelectNextData"
                            fontStyle="normal"
                            color="colorTheme.paymentTypeExpandData"
                            style={styles.AccordionDetailValue}
                          >
                            $ {t("CheckOff")}
                          </Text>
                        </View>
                        <Text />
                      </Box>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            )
          : null}

        {state.isNextOpen && renderNextPaymentOption()}
        {state.pendingModal && renderPendingTransactionPopup()}
        {state.isPayOffOpen && renderPayOffLoanDetails()}
        {state.isPaymentPlus && renderPaymentPlusSection()}

        <Center>
          <View marginBottom="5%" />
        </Center>
      </Box>
    </Stack>
  );

  return (
    <View style={styles.paymentTypyeHeadBody}>
      <View style={styles.mainBody}>
        {!paymentTypeStatus ? renderInactiveView() : renderActiveView()}
      </View>
    </View>
  );
};

export default PaymentType;
