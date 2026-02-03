import React, { useContext, useMemo, useState } from "react";
import { TouchableOpacity, Image, Platform } from "react-native";
import { Stack, HStack, Text, View } from "native-base";
import { useTranslation } from "react-i18next";
import { usePaymentStyles } from "../../styles/ACHPaymentAmountStyle";
import { ImageContext } from "../../../containers/context/context";
import {
  ACHPaymentChargeOffState,
  ACHPaymentOtherAmountState,
  PaymentTransaction,
} from "../Utils/Payment_Types";
import { thousandFormatterMethod } from "../Utils/Payment_Utils";
import ContinueAndCancelLayout from "./ContinueAndCancelLayout";
import DividerComponent from "./DividerComponent";
import PaymentBlock from "./PaymentBlock";
import { useDispatch, useSelector } from "react-redux";
import { DynamicAlert } from "../../../components/Alert";
import {
  MULTI_PAYMENTAMOUNT,
  MULTI_SPLIT_PAYMENTAMOUNT,
} from "../../../store/actions/payment/types";
import { usePaymentHandler } from "../CustomHooks/usePaymentHandler";

type ACHOtherPaymentProps = {
  updateState: (updates: Partial<ACHPaymentChargeOffState>) => void;
};
const ACHOtherPaymentSelection = ({ updateState }: ACHOtherPaymentProps) => {
  const { t } = useTranslation();
  const styles = usePaymentStyles();
  const dispatch = useDispatch();
  const { assets: imageData } = useContext(ImageContext);

  const {
    handleMinAchMultiAmountSummary,
    handleMinAchAmountSummary,
    handleMinACHToActiveDropDown,
    handleCloseMultiViewStatus,
    handleAmountInactive,
    handleMultiViewStatus,

    paymentGlobalState,
    updatePaymentGlobalState,
  } = usePaymentHandler();

  const paymentReducer = useSelector((state: any) => state.paymentReducer);
  const outStandingPayments =
    paymentReducer.paymentdetails?.outstandingPayments;
  const minPayment = outStandingPayments
    ? outStandingPayments[0].minPaymentDue
    : 0;

  const [localState, setLocalState] = useState<ACHPaymentOtherAmountState>({
    paymentInput1: "",
    paymentInput2: "",
    paymentInput3: "",
    minimumPay: minPayment || 0,

    achMultiMinSummary: false,
    isSchedulePayment2: false,
    isSchedulePayment3: false,
    enableContinueBtn: false,
  });
  const {
    paymentInput1,
    paymentInput2,
    paymentInput3,
    minimumPay,
    isSchedulePayment2,
    isSchedulePayment3,
    enableContinueBtn,
  } = localState;

  const updateLocalState = (updates: Partial<ACHPaymentOtherAmountState>) => {
    setLocalState((prev) => ({ ...prev, ...updates }));
  };

  const totalPaymentAmount = useMemo(
    () => Number(paymentInput1) + Number(paymentInput2) + Number(paymentInput3),
    [paymentInput1, paymentInput2, paymentInput3]
  );

  const formattedTotalPayment = thousandFormatterMethod(
    totalPaymentAmount.toFixed(2)
  );

  const formattedMinPay = thousandFormatterMethod(
    parseFloat(minimumPay.toString()).toFixed(2)
  );

  const achMinToDropDown = () => {
    handleMinACHToActiveDropDown();
    setLocalState((prev) => ({
      ...prev,
      paymentInput1: "",
      paymentInput2: "",
      paymentInput3: "",
      isSchedulePayment3: false,
      isSchedulePayment2: false,
      achMultiMinSummary: false,
      enableContinueBtn: false,
    }));
  };

  const resetOtherPaymentForACH = () => {
    setLocalState((prev) => ({
      ...prev,
      isOpen: true,
    }));
    handleAmountInactive();
  };

  const validatePaymentInput = (
    inputKey: "paymentInput1" | "paymentInput2" | "paymentInput3",
    value: string
  ) => {
    const totalBalance =
      paymentReducer?.paymentdetails?.totalBalanceAmount ?? 0;

    const parsedValue = parseFloat(value || "0");
    const isValidNumber = !isNaN(parsedValue);
    const isPositive = parsedValue > 0;

    // Base reset state (keep it string-based for TextInput)
    const resetState: Partial<ACHPaymentOtherAmountState> = {
      [inputKey]: "",
      enableContinueBtn: false,
    };

    // 1️⃣ Empty or zero input — reset directly
    if (!value || value === "0") {
      setLocalState((prev) => ({ ...prev, ...resetState }));
      return;
    }

    // 2️⃣ Exceeds total available balance — reset all payments and show alert
    if (parsedValue > totalBalance) {
      setLocalState((prev) => ({ ...prev, ...resetState }));
      setTimeout(() => {
        DynamicAlert("", t("AlertMessages.exceedTotalAmount"));
      }, 0);
      return;
    }

    // 3️⃣ Less than minimum allowed payment — reset this payment only
    if (parsedValue < minPayment) {
      setLocalState((prev) => ({ ...prev, ...resetState }));
      DynamicAlert("", t("AlertMessages.leastAmount") + minPayment.toFixed(2));
      return;
    }

    // 4️⃣ Valid number and positive — assign rounded or integer value
    if (isValidNumber && isPositive) {
      // Round to two decimals
      const roundedValue = parseFloat(parsedValue.toFixed(2));

      // Convert back to string for controlled input
      setLocalState((prev) => ({
        ...prev,
        [inputKey]: roundedValue.toString(),
        enableContinueBtn: true,
      }));
    }
  };

  const validateLeastAmount = async () => {
    const { paymentInput1, paymentInput2, paymentInput3 } = localState;

    // Helper: safely parse and fix decimals
    const parseFixed = (value: any, decimals = 2) =>
      parseFloat(parseFloat(value?.toString() || "0").toFixed(decimals));

    // Helper: show alert
    const showMinimumAmountAlert = () => {
      DynamicAlert("", t("AlertMessages.leastAmount") + parseFixed(minPayment));
    };

    // Convert to numbers once for safety
    const p1 = Number(paymentInput1) || 0;
    const p2 = Number(paymentInput2) || 0;
    const p3 = Number(paymentInput3) || 0;

    // Track if any reset happens
    let hasError = false;
    const newState: Partial<typeof localState> = {};

    // Validate each payment
    if (p1 > 0 && p1 < minPayment) {
      newState.paymentInput1 = "";
      hasError = true;
    }

    if (p2 > 0 && p2 < minPayment) {
      newState.paymentInput2 = "";
      hasError = true;
    }

    if (p3 > 0 && p3 < minPayment) {
      newState.paymentInput3 = "";
      hasError = true;
    }

    // If any payment was invalid
    if (hasError) {
      setLocalState((prev) => ({ ...prev, ...newState }));
      showMinimumAmountAlert();
      return false;
    }

    // All payments are valid
    return true;
  };

  const validateTotalPayment = () => {
    const totalAmount = (
      Number(localState.paymentInput1) +
      Number(localState.paymentInput2) +
      Number(localState.paymentInput3)
    ).toFixed(2);
    if (
      paymentReducer.paymentdetails.totalBalanceAmount < Number(totalAmount)
    ) {
      if (Number(localState.paymentInput3) > 0) {
        setLocalState((prev) => ({
          ...prev,
          isSchedulePayment3: false,
          paymentInput3: "",
          enableContinueBtn: false,
        }));
      } else {
        setLocalState((prev) => ({
          ...prev,
          achMultiMinSummary: false,
          isSchedulePayment2: false,
          paymentInput2: "",
          enableContinueBtn: false,
        }));
      }
      DynamicAlert("", t("AlertMessages.exceedTotalAmount"));
      return false;
    }
    return true;
  };

  const otherPaymentContinueForACH = async () => {
    let multiSplitAmount: PaymentTransaction[] = [];
    let multiTransactionAmount: PaymentTransaction[] = [];
    const { paymentInput1, paymentInput2, paymentInput3 } = localState;

    const isMoreThanLeastAmount = await validateLeastAmount();
    const isMoreThanMaxAmount = validateTotalPayment();

    //Return if any validation fails
    if (!isMoreThanLeastAmount || !isMoreThanMaxAmount) return;

    // validate Payment Inputs and prepare multiSplitAmount
    const userPayments = [
      Number(paymentInput1 || 0),
      Number(paymentInput2 || 0),
      Number(paymentInput3 || 0),
    ].filter((amt) => amt > 0);

    let currentOutstandingIndex = 0;
    for (let i = 0; i < userPayments.length; i++) {
      let remainingPayment = userPayments[i];

      while (
        remainingPayment > 0 &&
        currentOutstandingIndex < outStandingPayments.length
      ) {
        const { balanceAmount, applNo } =
          outStandingPayments[currentOutstandingIndex];

        const usedAmount = Math.min(remainingPayment, balanceAmount);

        multiSplitAmount.push({
          payment: `Payment${multiSplitAmount.length + 1}`,
          amount: usedAmount,
          applNo,
        });

        remainingPayment -= usedAmount;

        // If fully covered this outstanding, move to the next one
        if (usedAmount === balanceAmount) {
          currentOutstandingIndex++;
        } else {
          // Payment fits partially into this outstanding — stop moving further
          break;
        }
      }
    }
    dispatch({
      type: MULTI_SPLIT_PAYMENTAMOUNT,
      payload: { multiSplitTransactionAmount: multiSplitAmount },
    });

    // validate Payment Inputs and prepare multiTransactionalAmount
    const inputs = [paymentInput1, paymentInput2, paymentInput3];

    // Always create 3 payment entries
    multiTransactionAmount = inputs.map((amount, index) => {
      const applNo =
        outStandingPayments[index]?.applNo ||
        outStandingPayments[outStandingPayments.length - 1]?.applNo ||
        null;
      return {
        [`payment${index + 1}`]: `Payment${index + 1}`,
        amount: isNaN(Number(amount)) ? 0 : amount,
        applNo,
      };
    });
    dispatch({
      type: MULTI_PAYMENTAMOUNT,
      payload: { multiTransactionAmount: multiTransactionAmount },
    });

    updateState({ isSchedulePayment3: isSchedulePayment3 });

    if (
      localState.achMultiMinSummary === true ||
      paymentGlobalState.achMultiMinView === true
    ) {
      handleMinAchMultiAmountSummary();
      setLocalState((prev) => ({
        ...prev,
        achMultiMinSummary: false,
      }));
    } else {
      handleMinAchAmountSummary();
      setLocalState((prev) => ({
        ...prev,
      }));
    }
  };

  const openSchedulePayment = async () => {
    const nextPaymentFlag = await validateLeastAmount();
    if (nextPaymentFlag) {
      handleMultiViewStatus(true);
      if (!localState.isSchedulePayment2 && minPayment > 0) {
        setLocalState((prev) => ({
          ...prev,
          achMultiMinSummary: true,
          isSchedulePayment2: true,
          enableContinueBtn: false,
        }));
      } else {
        if (
          Number(localState.paymentInput2) === 0 ||
          Number(localState.paymentInput2) < minPayment ||
          Number(localState.paymentInput1) + Number(localState.paymentInput2) >=
            paymentReducer.paymentdetails.totalBalanceAmount
        ) {
          null;
        } else {
          setLocalState((prev) => ({
            ...prev,
            achMultiMinSummary: true,
            isSchedulePayment2: false,
            isSchedulePayment3: true,
            enableContinueBtn: false,
          }));
          updatePaymentGlobalState({ chargeOffPayment3Check: true });
        }
      }
    }
  };

  const closeScheduledPayment = () => {
    if (localState.isSchedulePayment3 === true) {
      setLocalState((prev) => ({
        ...prev,
        achMultiMinSummary: false,
        isSchedulePayment3: false,
        isSchedulePayment2: false,
        paymentInput3: "",
        enableContinueBtn: true,
      }));
    } else {
      handleCloseMultiViewStatus(false);
      setLocalState((prev) => ({
        ...prev,
        achMultiMinSummary: false,
        isSchedulePayment2: false,
        enableContinueBtn: true,
        paymentInput2: "",
      }));
    }
  };
  const closeThirdSchedulePayment = () => {
    updatePaymentGlobalState({ chargeOffPayment3Check: false });
    setLocalState((prev) => ({
      ...prev,
      isSchedulePayment3: false,
      isSchedulePayment2: true,
      enableContinueBtn: true,
      paymentInput3: "",
    }));
  };

  const renderSchedulePayment2 = () => {
    return (
      <PaymentBlock
        title={t("Payment2")}
        value={paymentInput2}
        isExpanded={isSchedulePayment2}
        showMinPay={true}
        minPayValue={formattedMinPay}
        onClose={closeScheduledPayment}
        onChange={(v) => updateLocalState({ paymentInput2: v })}
        onValidate={() => validatePaymentInput("paymentInput2", paymentInput2)}
        assets={imageData}
        styles={styles}
      />
    );
  };
  const renderSchedulePayment3 = () => {
    return (
      <>
        {isSchedulePayment3 && (
          <PaymentBlock
            title={t("Payment3")}
            value={paymentInput3}
            isExpanded={isSchedulePayment3}
            showMinPay={true}
            minPayValue={formattedMinPay}
            onClose={closeThirdSchedulePayment}
            onChange={(v) => updateLocalState({ paymentInput3: v })}
            onValidate={() =>
              validatePaymentInput("paymentInput3", paymentInput3)
            }
            assets={imageData}
            styles={styles}
          />
        )}
      </>
    );
  };

  return (
    <View>
      <Text
        fontWeight="400"
        fontFamily="fontBrand.paymentAmountExpandText"
        fontStyle="normal"
        color="colorTheme.paymentTypeExpandText1"
        style={styles.OptToText}
      >
        {t("ChargeOffACHPayment")}
      </Text>

      <TouchableOpacity onPress={achMinToDropDown}>
        <View
          backgroundColor="colorTheme.paymentTypeNextExpandBG"
          borderColor=" colorTheme.paymentChargeOffSelectBoxBorder"
          style={styles.AccordionSummary}
        >
          <Text
            mx={3}
            textAlign="left"
            alignSelf="center"
            color="colorTheme.paymentAmountHeaderTitle"
            fontWeight="700"
            fontFamily="fontBrand.paymentAmtPay"
            fontStyle="normal"
            textTransform="uppercase"
            style={styles.nextPaymentTitle}
          >
            {t("OtherAmount")}
          </Text>
          <HStack right={3} space={2}>
            <Text
              alignSelf="center"
              fontWeight="700"
              fontFamily="fontBrand.paymentAmtPayValue"
              fontStyle="normal"
              color="colorTheme.paymentAmountHeaderTitle"
              style={styles.AccordionDetailValue}
            >
              ${formattedTotalPayment}
            </Text>

            <Image
              source={imageData.arrowUpIcon}
              style={styles.minimumPayDropIcon}
            />
          </HStack>
        </View>
      </TouchableOpacity>

      <View style={styles.accordionResetContainer}>
        <Stack mx={3}>
          <PaymentBlock
            title={t("Payment1")}
            value={paymentInput1}
            isExpanded={!localState.achMultiMinSummary}
            showMinPay={true}
            minPayValue={formattedMinPay}
            onClose={undefined}
            onChange={(v) => updateLocalState({ paymentInput1: v })}
            onValidate={() =>
              validatePaymentInput("paymentInput1", paymentInput1)
            }
            assets={imageData}
            styles={styles}
          />

          {localState.achMultiMinSummary && (
            <>
              {renderSchedulePayment2()}
              {renderSchedulePayment3()}
            </>
          )}

          <DividerComponent />

          <HStack marginLeft={1} justifyContent="space-between">
            <Text style={styles.totalPayText}>{t("TotalPay")}</Text>
            <Text style={styles.totalPaymentValue}>
              ${formattedTotalPayment}
            </Text>
          </HStack>

          {paymentInput1 !== "" && !isSchedulePayment3 && (
            <View style={styles.schedulePaymentContainer}>
              <TouchableOpacity onPress={openSchedulePayment}>
                <Text style={styles.schedulePaymentText}>
                  + {t("ScheduleAnotherPayment")}
                </Text>
              </TouchableOpacity>
            </View>
          )}

          <ContinueAndCancelLayout
            onPressContinue={otherPaymentContinueForACH}
            onPressCancel={resetOtherPaymentForACH}
            isContinueDisabled={!enableContinueBtn}
          />
        </Stack>
      </View>
    </View>
  );
};

export default ACHOtherPaymentSelection;
