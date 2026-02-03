import React, { useContext, useEffect, useState } from "react";
import { Box, Divider, HStack, Stack, Text, View } from "native-base";
import { Image, ImageStyle, Platform, Pressable } from "react-native";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { ImageContext } from "../../containers/context/context";

import { thousandFormatter } from "../../utils/validator";
import { isIphoneX } from "../styles/iPhoneStyles";
import { usePaymentStyles } from "../styles/ACHPaymentAmountStyle";
import { IS_FAST_FUND, IS_LEVEL_UP } from "../../utils/AppUtils";
import TextComponent from "../../containers/Screens/CustomComponents/TextComponent";
import SelectOptionDropDown from "./Components/SelectOptionDropDown";
import ContinueAndCancelLayout from "./Components/ContinueAndCancelLayout";
import PayoffAmountSelection from "./Components/PayoffAmountSelection";
import PayoffSummaryForm from "./Components/PayoffSummaryForm";
import {
  ACHPaymentChargeOffState,
  OutstandingPayment,
} from "./Utils/Payment_Types";
import MinimumSummaryForm from "./Components/MinimumSummaryForm";
import MultiSummaryForm from "./Components/MultiSummaryForm";
import { MULTI_PAYMENTAMOUNT } from "../../store/actions/payment/types";
import DividerComponent from "./Components/DividerComponent";
import { usePaymentHandler } from "./CustomHooks/usePaymentHandler";

const isiPhoneLarge = isIphoneX();

type PaymentDetails = {
  totalBalanceAmount: number;
  totalRebateAmount: number;
};

type AccordionState = {
  isShow: boolean;
  modalStatus: boolean;
};

type AccordionProps = {
  state: ACHPaymentChargeOffState;
  updateState: (updates: Partial<ACHPaymentChargeOffState>) => void;
};

const AccordionComponent: React.FC<AccordionProps> = ({ ...props }) => {
  const {
    handleAmountInactive,
    handleCloseMultiViewStatus,
    handleDebitMinToActiveDropDown,
    handleMinACHToActiveDropDown,
    handleMinAmountSummary,
    handleMinAchAmountSummary,
    handleMinAchMultiAmountSummary,
    handleMinPayFromACH,
    handleMinPayFromDebit,
    handlePayoffDebitAmount,
    handlePayoffACHDebitAmount,
    handleMultiViewStatus,
    paymentGlobalState,
  } = usePaymentHandler();
  const {
    amountDropDownStatus,
    achMultiMinView,
    amountPayOffDebitView,
    amountPayOffACHView,
    achAmountDropDownStatus,
    amountMinDebitView,
    amountMinACHView,
    debitPayOffSummaryView,
    achPayOffSummaryView,
    debitMinSummaryView,
    achMinSummaryView,
    achMinMultiSummaryView,
  } = paymentGlobalState;
  const styles = usePaymentStyles();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const images = useContext(ImageContext);
  const imageData = images.assets;

  // Redux selectors with proper typing
  const missedPaymentDetails = useSelector(
    (state: any) =>
      state.paymentReducer.missedPaymentDetails as OutstandingPayment[]
  );

  const isMinAmountAvl = missedPaymentDetails[0]?.balanceAmount ? true : false;
  const minAmount = isMinAmountAvl && missedPaymentDetails[0]?.balanceAmount;
  const paymentDetails = useSelector(
    (state: any) => state.paymentReducer.paymentdetails as PaymentDetails
  );

  const [state, setState] = useState<AccordionState>({
    isShow: false,
    modalStatus: true,
  });

  useEffect(() => {
    /* 
    Here to maintain same structure for Min/Other Pay in charge off accounts
    We are using the Min of Debit as we dont have Multi payment in Delinquency
    */
    if (minAmount) {
      props.updateState({
        isDebitCardMinimumPayCont: true,
        debitSplitAmount: minAmount.toFixed(2),
      });
    }
  }, [minAmount]);

  // Helper functions
  const toggleState = (key: keyof AccordionState) => {
    setState((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const formatCurrency = (value: number | string) => {
    return thousandFormatter(value.toString());
  };

  // Event handlers
  const handleExpandOption = () => toggleState("modalStatus");

  const handleOpenPayoffLoan = () => {
    if (amountDropDownStatus) {
      handlePayoffDebitAmount(true);
    } else {
      handlePayoffACHDebitAmount(true);
    }
  };

  const handleOpenMinimumPaymentDue = () => {
    if (amountDropDownStatus) {
      handleMinPayFromDebit(true);
    } else {
      handleMinPayFromACH(true);
    }
  };

  const handleMinimumPaymentContinue = (isACH: boolean, isMulti: boolean) => {
    if (isACH) {
      const multiSplitAmount = [
        {
          payment1: "Payment1",
          amount: parseFloat(minAmount.toString()).toFixed(2),
          applNo: missedPaymentDetails[0].applNo,
        },
      ];
      if (isMulti) {
        handleMinAchMultiAmountSummary();
        multiSplitAmount.push({
          payment1: "Payment2",
          amount: parseFloat(
            missedPaymentDetails[1]?.balanceAmount.toString()
          ).toFixed(2),
          applNo: missedPaymentDetails[1].applNo,
        });
      } else {
        handleMinAchAmountSummary();
      }
      dispatch({
        type: MULTI_PAYMENTAMOUNT,
        payload: { multiTransactionAmount: multiSplitAmount },
      });
    } else {
      handleMinAmountSummary();
    }
  };

  // Component sections
  const renderSelectAmountOption = () => (
    <View style={styles.AccordionStyle1}>
      <Stack mx={1} mb={2}>
        <Text
          fontWeight="400"
          fontFamily="fontBrand.paymentAmountExpandText"
          fontStyle="normal"
          color="colorTheme.paymentTypeExpandText1"
          style={styles.OptToText}
        >
          {t("PleaseSelect")}
        </Text>
      </Stack>

      <SelectOptionDropDown
        isInActive={false}
        onDropdownPress={handleExpandOption}
        showDivider={true}
        imageIcon={
          state.modalStatus
            ? imageData.arrowUpIconChargeOffSelect
            : IS_LEVEL_UP
            ? imageData.dropdownWhiteIcon
            : imageData.DropDownOrange
        }
        textColor="colorTheme.paymentTypeChargeOffExpandText"
      />

      {state.modalStatus && (
        <View
          backgroundColor="colorTheme.paymentTypeNextExpandBG"
          borderColor=" colorTheme.paymentChargeOffSelectBoxBorder"
        >
          <Pressable
            style={styles.minimumPaymentView}
            onPress={handleOpenMinimumPaymentDue}
          >
            <Box>
              <HStack mx={3} mt={4} justifyContent="space-between">
                <TextComponent
                  fontWeight="700"
                  fontFamily="fontBrand.paymentAmtPay"
                  color="colorTheme.delinquencySelectListTitle"
                  fontStyle="normal"
                  style={styles.AccordionDetailTitle}
                  content="MinimumPaymentDue"
                />
                {minAmount && (
                  <TextComponent
                    fontWeight="700"
                    fontFamily="fontBrand.paymentAmtPayValue"
                    color="colorTheme.delinquencySelectListValue"
                    style={styles.AccordionDetailValue}
                    content={`$${formatCurrency(minAmount.toFixed(2))}`}
                  />
                )}
              </HStack>
            </Box>
          </Pressable>

          <Pressable
            style={styles.touchableBoxView}
            onPress={handleOpenPayoffLoan}
          >
            <Box>
              <HStack mx={3} mt={4} justifyContent="space-between">
                <TextComponent
                  color="colorTheme.delinquencySelectListTitle"
                  fontFamily="fontBrand.paymentAmtPay"
                  fontWeight="700"
                  style={styles.AccordionDetailTitle}
                  content="PayOffMyLoan"
                />

                <TextComponent
                  color="colorTheme.delinquencySelectListValue"
                  fontFamily="fontBrand.paymentAmtPayValue"
                  fontWeight="700"
                  style={styles.AccordionDetailValue}
                  content={`$${formatCurrency(
                    paymentDetails.totalBalanceAmount.toFixed(2)
                  )}`}
                />
              </HStack>
            </Box>
          </Pressable>
        </View>
      )}
    </View>
  );

  const renderMinimumPaymentSection = (isACH: boolean) => {
    const isMulti = isACH && achMultiMinView;
    const totalAmount = isMulti
      ? parseFloat(missedPaymentDetails[0].balanceAmount.toString()) +
        parseFloat(missedPaymentDetails[1].balanceAmount.toString())
      : parseFloat(missedPaymentDetails[0].balanceAmount.toString());

    return (
      <View style={styles.delinquencyAccordionStyle}>
        <Stack mx={1}>
          <TextComponent
            fontFamily="fontBrand.paymentAmountExpandText"
            color="colorTheme.delinquencyPaymentTypeExpandText"
            style={styles.OptToText}
            content={
              isACH ? "DeliquencyACHMinimumPay" : "DeliquencydebitMinimumpay"
            }
          />
        </Stack>

        <View style={isACH && styles.delinquencyAccordionStyle1}>
          <Pressable
            onPress={() =>
              isACH
                ? handleMinACHToActiveDropDown()
                : handleDebitMinToActiveDropDown()
            }
          >
            <View
              backgroundColor="colorTheme.paymentAmountHeaderExpendBG"
              borderBottomColor="colorTheme.paymentChargeOffSelectBottomBorder"
              style={styles.AccordionSummary}
            >
              <TextComponent
                color="colorTheme.paymentAmountHeaderTitle"
                fontWeight="700"
                fontFamily="fontBrand.paymentAmtPay"
                textAlign="left"
                textTransform="uppercase"
                marginHorizontal={3}
                marginTop={
                  Platform.OS === "android" ? 0 : IS_FAST_FUND ? 1.5 : 0
                }
                style={styles.nextPaymentTitle}
                content="MinimumPayment"
              />

              <HStack
                right={3}
                space={2}
                mt={Platform.OS === "android" ? null : IS_FAST_FUND ? 1.5 : 0}
                style={{ justifyContent: "center", alignItems: "center" }}
              >
                <TextComponent
                  fontWeight="700"
                  fontFamily="fontBrand.paymentAmtPayValue"
                  color="colorTheme.paymentTypeChargeOffExpandText"
                  style={styles.AccordionDetailValue}
                  content={`$ ${formatCurrency(totalAmount.toFixed(2))}`}
                />

                <View style={styles.minimumPayDropIconContainer}>
                  <Image
                    source={imageData.arrowUpIcon}
                    style={styles.minimumPayDropIcon as ImageStyle}
                  />
                </View>
              </HStack>
            </View>
          </Pressable>

          <View style={{ marginHorizontal: 10 }}>
            <HStack my={4} justifyContent="space-between">
              {!isMulti ? (
                <Text
                  style={styles.payment}
                  color="colorTheme.delinquencyMinPayment"
                  fontFamily="fontBrand.paymentpay"
                  fontStyle="normal"
                  fontWeight="300"
                  alignSelf="center"
                >
                  {t("PaymentAmount")}
                </Text>
              ) : (
                <Text
                  style={styles.payment}
                  color="colorTheme.delinquencyMinPayment"
                  fontFamily="fontBrand.paymentpay"
                  fontStyle="normal"
                  fontWeight="700"
                  alignSelf="center"
                >
                  {t("Payment1")}
                </Text>
              )}

              {minAmount && (
                <Text
                  style={styles.paymentValue}
                  color="colorTheme.delinquencyMinPaymentValue"
                  fontFamily="fontBrand.paymentNumberAmt"
                  fontStyle="normal"
                  fontWeight="700"
                >
                  ${formatCurrency(minAmount.toFixed(2))}
                </Text>
              )}
            </HStack>
            {/* Payment breakdown */}

            {isMulti && (
              <>
                <HStack justifyContent="space-between">
                  <HStack space={2}>
                    <Pressable
                      onPress={() => handleCloseMultiViewStatus(false)}
                    >
                      <Image
                        source={imageData.RedX}
                        style={styles.redXImage as ImageStyle}
                      />
                    </Pressable>

                    <TextComponent
                      style={styles.payment}
                      color="colorTheme.delinquencyMinPayment"
                      fontFamily="fontBrand.paymentpay"
                      fontWeight="500"
                      content="Payment2"
                    />
                  </HStack>
                  <HStack flexDirection="row">
                    <TextComponent
                      style={[{ padding: 2 }, styles.paymentValue]}
                      color="colorTheme.modalCancel"
                      fontFamily="fontBrand.paymentNumberAmt"
                      fontWeight="700"
                      content={`$  ${missedPaymentDetails[1].balanceAmount}`}
                    />
                  </HStack>
                </HStack>
                {/* Total pay section */}
                <DividerComponent />
                <View>
                  <HStack marginLeft="5%" mt={4} justifyContent="space-between">
                    <TextComponent
                      fontSize={18}
                      color="colorTheme.delinquencyMinPayment"
                      fontFamily="fontBrand.paymentTotalPay"
                      fontWeight="100"
                      textTransform="uppercase"
                      content="TotalPay"
                    />
                    <TextComponent
                      style={[{ lineHeight: 27 }, styles.totalAmountValue]}
                      color="colorTheme.delinquencyMinTotalPaymentValue"
                      fontFamily="fontBrand.paymentNumberAmt"
                      fontStyle="normal"
                      fontWeight="700"
                      content={`$ ${formatCurrency(totalAmount.toFixed(2))}`}
                    />
                  </HStack>
                </View>
              </>
            )}

            {!isMulti && missedPaymentDetails.length > 1 && (
              <Pressable onPress={() => handleMultiViewStatus(true)}>
                <Text style={styles.schedulePaymentText}>
                  + {t("ScheduleAnotherPayment")}
                </Text>
              </Pressable>
            )}

            {/* Action buttons */}

            <ContinueAndCancelLayout
              onPressContinue={() =>
                handleMinimumPaymentContinue(isACH, isMulti)
              }
              onPressCancel={() => handleAmountInactive()}
              isContinueDisabled={false}
            />
          </View>
        </View>
      </View>
    );
  };

  return (
    <Box>
      {/* Main sections */}
      {(amountDropDownStatus || achAmountDropDownStatus) &&
        renderSelectAmountOption()}

      {amountMinDebitView && renderMinimumPaymentSection(false)}
      {amountMinACHView && renderMinimumPaymentSection(true)}

      {(amountPayOffDebitView || amountPayOffACHView) && (
        <PayoffAmountSelection />
      )}

      {(debitMinSummaryView || achMinSummaryView) && (
        <MinimumSummaryForm state={props.state} />
      )}

      {(debitPayOffSummaryView || achPayOffSummaryView) && (
        <PayoffSummaryForm />
      )}

      {achMinMultiSummaryView && <MultiSummaryForm state={props.state} />}
    </Box>
  );
};

export default AccordionComponent;
