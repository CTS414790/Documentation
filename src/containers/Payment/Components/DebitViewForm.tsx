import React, { useContext, useState } from "react";
import {
  Image,
  TextInput,
  Pressable,
  Platform,
  NativeSyntheticEvent,
  TextInputChangeEventData,
} from "react-native";
import { Stack, HStack, Text, View } from "native-base";
import { useTranslation } from "react-i18next";
import { usePaymentStyles } from "../../styles/ACHPaymentAmountStyle";
import { ImageContext } from "../../../containers/context/context";
import {
  ACHPaymentChargeOffState,
  OutstandingPayment,
  PaymentTransaction,
} from "../Utils/Payment_Types";
import { thousandFormatterMethod } from "../Utils/Payment_Utils";
import {
  FixedTwoDigitDecimal,
  textInputSymbolValidate,
} from "../../../utils/validator";
import ContinueAndCancelLayout from "./ContinueAndCancelLayout";
import { DynamicAlert } from "../../../components/Alert";
import { useDispatch, useSelector } from "react-redux";
import { MULTI_PAYMENTAMOUNT } from "../../../store/actions/payment/types";
import { usePaymentHandler } from "../CustomHooks/usePaymentHandler";
import DividerComponent from "./DividerComponent";

interface DebitViewFormProps {
  state: ACHPaymentChargeOffState;
  updateState: (updates: Partial<ACHPaymentChargeOffState>) => void;
}

const DebitViewForm = ({ state, updateState }: DebitViewFormProps) => {
  const styles = usePaymentStyles();
  const { assets: imageData } = useContext(ImageContext);
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const {
    handleDebitMinToActiveDropDown,
    handleAmountInactive,
    handleMinAmountSummary,
  } = usePaymentHandler();

  /*
  TODO: 
  Here we are using the outStandingPayments but we filtered the 
  outStandingPayments w.r.t to "R" & "C" and stored to Missed Payments
  in the ACSPaymentDetails
  we using the Missed Payments with "R" state in the Deliquency 
  the are we supposed to use Missed Payments with Only "C" state in ChargeOFF?
  */

  const paymentReducer = useSelector((state: any) => state.paymentReducer);
  const outStandingPayments: OutstandingPayment[] =
    paymentReducer.paymentdetails?.outstandingPayments;

  const minimumPay = outStandingPayments
    ? outStandingPayments[0].minPaymentDue
    : 0;

  const [debitSplitAmount, setBebitSplitAmount] = useState("");
  const formatteddebitSplitAmount = debitSplitAmount
    ? thousandFormatterMethod(parseFloat(debitSplitAmount).toFixed(2))
    : "0.00";
  const textInputPlaceHolderColor = "#A0A0A0";

  const formattedMinPay1 = thousandFormatterMethod(
    parseFloat(minimumPay.toString()).toFixed(2)
  );

  const otherPaymentContinueForDebitCard = async () => {
    let multiSplitAmount: PaymentTransaction[] = [];
    let amountSplit = 0,
      amountSplit1 = 0;
    if (Number(debitSplitAmount) < minimumPay) {
      setBebitSplitAmount("");
      DynamicAlert(
        "",
        t("AlertMessages.leastAmount") +
          parseFloat(minimumPay.toString()).toFixed(2)
      );
      return;
    }

    if (
      paymentReducer.paymentdetails.totalBalanceAmount <
      Number(debitSplitAmount)
    ) {
      setBebitSplitAmount("");
      DynamicAlert("", t("AlertMessages.exceedTotalAmount"));
      return;
    }

    if (
      outStandingPayments.length === 2 &&
      Number(debitSplitAmount) > outStandingPayments[0].balanceAmount
    ) {
      amountSplit =
        Number(debitSplitAmount) - outStandingPayments[0].balanceAmount;
      if (amountSplit <= outStandingPayments[1].balanceAmount) {
        multiSplitAmount = [
          {
            payment1: "Payment1",
            amount: outStandingPayments[0].balanceAmount,
            applNo: outStandingPayments[0].applNo,
          },
          {
            payment2: "Payment2",
            amount: parseFloat(amountSplit.toString()).toFixed(2),
            applNo: outStandingPayments[1].applNo,
          },
        ];
      }
    } else if (
      outStandingPayments.length === 3 &&
      Number(debitSplitAmount) > outStandingPayments[0].balanceAmount
    ) {
      amountSplit =
        Number(debitSplitAmount) - outStandingPayments[0].balanceAmount;
      if (amountSplit <= outStandingPayments[1].balanceAmount) {
        multiSplitAmount = [
          {
            payment1: "Payment1",
            amount: outStandingPayments[0].balanceAmount,
            applNo: outStandingPayments[0].applNo,
          },
          {
            payment2: "Payment2",
            amount: parseFloat(amountSplit.toString()).toFixed(2),
            applNo: outStandingPayments[1].applNo,
          },
        ];
      } else if (amountSplit > outStandingPayments[1].balanceAmount) {
        amountSplit1 = amountSplit - outStandingPayments[1].balanceAmount;
        multiSplitAmount = [
          {
            payment1: "Payment1",
            amount: parseFloat(
              outStandingPayments[0].balanceAmount.toString()
            ).toFixed(2),
            applNo: outStandingPayments[0].applNo,
          },
          {
            payment2: "Payment2",
            amount: parseFloat(
              outStandingPayments[1].balanceAmount.toString()
            ).toFixed(2),
            applNo: outStandingPayments[1].applNo,
          },
          {
            payment3: "Payment3",
            amount: parseFloat(amountSplit1.toString()).toFixed(2),
            applNo: outStandingPayments[2].applNo,
          },
        ];
      }
    } else {
      multiSplitAmount = [
        {
          payment1: "Payment1",
          amount: parseFloat(debitSplitAmount.toString()).toFixed(2),
          applNo: outStandingPayments[0].applNo,
        },
      ];
    }
    handleMinAmountSummary();
    updateState({
      isDebitCardMinimumPayCont: true,
      debitSplitAmount: debitSplitAmount,
    });
    dispatch({
      type: MULTI_PAYMENTAMOUNT,
      payload: { multiTransactionAmount: multiSplitAmount },
    });
  };

  const validateTextInput = (
    event: NativeSyntheticEvent<TextInputChangeEventData>
  ) => {
    let text = event.nativeEvent.text;
    const validator = textInputSymbolValidate(text);
    text = validator;
    setBebitSplitAmount(text);
  };

  const resetOtherPaymentForDebitCard = () => {
    handleAmountInactive();
  };

  const fixedDecimalInput = (debitSplitAmount: string) => {
    if (debitSplitAmount != "0") {
      const val = FixedTwoDigitDecimal(debitSplitAmount);
      setBebitSplitAmount(val);
    }
  };

  const validateAmount = async (debitSplitAmount: string) => {
    let totalAmount = 0;
    if (debitSplitAmount !== "") {
      totalAmount = parseFloat(debitSplitAmount);
    } else {
      setBebitSplitAmount("");
    }
    if (paymentReducer.paymentdetails.totalBalanceAmount < totalAmount) {
      totalAmount = 0;
      setBebitSplitAmount("");
      DynamicAlert("", t("AlertMessages.exceedTotalAmount"));
    } else if (isNaN(totalAmount) === false) {
      if (parseInt(debitSplitAmount) > 0) {
        if (
          Math.round(parseFloat(debitSplitAmount) * 100) / 100 !=
          parseFloat(debitSplitAmount)
        ) {
          const roundedNumber = Math.floor(
            parseFloat(debitSplitAmount) * 100
          ).toFixed(2);
          setBebitSplitAmount(roundedNumber);
        } else {
          setBebitSplitAmount(debitSplitAmount);
        }
      }
    }
  };

  const debitMinToDropDown = () => {
    handleDebitMinToActiveDropDown();
  };

  return (
    <View>
      <Stack mx={1} my={2}>
        <Text
          fontWeight="400"
          fontFamily="fontBrand.paymentAmountEnterText"
          fontStyle="normal"
          color="colorTheme.paymentTypeExpandText1"
          style={styles.OptToText}
        >
          {t("OptToPayChargeOff")}
        </Text>
      </Stack>

      <View style={styles.AccordionPayoffStyle}>
        <View style={styles.AccordionPayoffStyle}>
          <Pressable onPress={debitMinToDropDown}>
            <View
              backgroundColor="colorTheme.paymentTypeNextExpandBG"
              borderColor=" colorTheme.paymentChargeOffSelectBoxBorder"
              style={styles.AccordionSummary}
            >
              <Text
                mx={3}
                textAlign="left"
                mt={Platform.OS === "android" ? null : 1.5}
                color="colorTheme.paymentAmountHeaderTitle"
                fontWeight="700"
                fontFamily="fontBrand.paymentAmtPay"
                fontStyle="normal"
                textTransform="uppercase"
                style={styles.nextPaymentTitle}
              >
                {t("OtherAmount")}
              </Text>
              <HStack
                right={3}
                space={2}
                mt={Platform.OS === "android" ? null : 1.5}
              >
                <Text
                  alignSelf="center"
                  fontWeight="700"
                  fontFamily="fontBrand.paymentAmtPayValue"
                  fontStyle="normal"
                  color="colorTheme.paymentTypeChargeOffExpandText"
                  style={styles.AccordionDetailValue}
                >
                  ${formatteddebitSplitAmount}
                </Text>
                <View style={styles.dropdownIconContainer}>
                  <Image
                    source={imageData.arrowUpIcon}
                    style={styles.minimumPayDropIcon}
                  />
                </View>
              </HStack>
            </View>
          </Pressable>

          <View style={styles.accordionResetContainer}>
            <Stack mt={3} mx={2}>
              <HStack justifyContent="space-between" alignItems="center">
                <Stack>
                  <Text style={styles.paymentTitle}>{t("Payment")}</Text>
                  <View>
                    <Text style={styles.minimumPayTextStyle}>
                      {t("MinimumPay")}
                    </Text>
                    <Text style={styles.minimumPayValue}>
                      ${formattedMinPay1}
                    </Text>
                  </View>
                </Stack>

                <View style={styles.schedulePaymentTextInputView}>
                  <Image
                    source={imageData.PlusGreen}
                    style={styles.plusGreenImage}
                  />
                  <View style={styles.amountInputContainer}>
                    {(Number(debitSplitAmount) > 0 ||
                      debitSplitAmount.toString() !== "") && (
                      <Text style={styles.dollarSign}>$</Text>
                    )}
                    <TextInput
                      style={styles.debitInputStyle}
                      onChangeText={validateAmount}
                      value={debitSplitAmount.toString()}
                      placeholder="$ 0.00"
                      placeholderTextColor={textInputPlaceHolderColor}
                      keyboardType="numeric"
                      returnKeyType="next"
                      clearButtonMode="always"
                      underlineColorAndroid="transparent"
                      selectionColor="white"
                      onSubmitEditing={() =>
                        fixedDecimalInput(debitSplitAmount)
                      }
                      onBlur={() => fixedDecimalInput(debitSplitAmount)}
                      onChange={validateTextInput}
                    />
                  </View>
                </View>
              </HStack>

              <DividerComponent />

              <HStack justifyContent="space-between">
                <Text style={styles.totalPayText}>{t("TotalPay")}</Text>
                <Text style={styles.totalPaymentValue}>
                  $
                  {thousandFormatterMethod(Number(debitSplitAmount).toFixed(2))}
                </Text>
              </HStack>

              <ContinueAndCancelLayout
                isContinueDisabled={!(Number(debitSplitAmount) > 0)}
                onPressCancel={resetOtherPaymentForDebitCard}
                onPressContinue={otherPaymentContinueForDebitCard}
              />
            </Stack>
          </View>
        </View>
      </View>
    </View>
  );
};

export default DebitViewForm;
