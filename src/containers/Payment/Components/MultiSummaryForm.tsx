import React from "react";
import { TouchableOpacity, Platform } from "react-native";
import { Accordion, Stack, HStack, Text } from "native-base";
import { useTranslation } from "react-i18next";
import { usePaymentStyles } from "../../styles/ACHPaymentAmountStyle";
import { useSelector } from "react-redux";
import { ACHPaymentChargeOffState } from "../Utils/Payment_Types";
import { thousandFormatterMethod } from "../Utils/Payment_Utils";
import { IS_LEVEL_UP } from "../../../utils/AppUtils";
import DividerComponent from "./DividerComponent";
import { usePaymentHandler } from "../CustomHooks/usePaymentHandler";

interface MultiSummaryFormProps {
  state: ACHPaymentChargeOffState;
}

const MultiSummaryForm = ({ state }: MultiSummaryFormProps) => {
  const styles = usePaymentStyles();
  const { handleMinACHMultiSummary } = usePaymentHandler();
  const { paymentReducer } = useSelector((state: any) => state);

  const { t } = useTranslation();
  const { isSchedulePayment3 } = state;

  return (
    <TouchableOpacity onPress={() => handleMinACHMultiSummary()}>
      <Accordion
        backgroundColor="colorTheme.paymentChargeOffPayOffConBG"
        borderColor={IS_LEVEL_UP ? "#ffffff" : null}
        borderRadius={0}
        borderWidth={1}
        mt={0}
        marginBottom={Platform.OS === "android" ? -2 : -5}
      >
        <Accordion.Summary
          flexDirection="row"
          justifyContent="space-between"
          borderBottomColor="colorTheme.dividerColor"
          borderBottomWidth={3}
        >
          <Text
            color="colorTheme.paymentChargeOffMultiContinueTotal"
            fontWeight="500"
            fontFamily="fontBrand.paymentTotalPay"
            fontStyle="normal"
            style={styles.paymentPlusHeader}
            opacity={IS_LEVEL_UP ? 0.5 : null}
          >
            {t("TotalPay")}
          </Text>
          <Text
            color="colorTheme.paymentChargeOffMultiContinueTotal"
            fontWeight="700"
            fontFamily="fontBrand.paymentTotalPayAmt"
            fontStyle="normal"
            style={styles.paymentPlusHeaderAmount}
            opacity={IS_LEVEL_UP ? 0.5 : null}
          >
            {" "}
            $
            {thousandFormatterMethod(
              (
                parseFloat(paymentReducer.multiTransactionAmount[0].amount) +
                parseFloat(paymentReducer.multiTransactionAmount[1].amount) +
                (isSchedulePayment3
                  ? parseFloat(paymentReducer.multiTransactionAmount[2].amount)
                  : 0)
              ).toFixed(2)
            )}
          </Text>
        </Accordion.Summary>
        <Stack mx={4} my={2}>
          <HStack pt={2} justifyContent="space-between" alignItems="center">
            <Text style={styles.PaymentStyle}>{t("Payment1")}</Text>
            <Text style={styles.PaymentValStyle}>
              $
              {parseFloat(
                paymentReducer.multiTransactionAmount[0].amount
              ).toFixed(2)}
            </Text>
          </HStack>
          <DividerComponent />
          <HStack py={2} justifyContent="space-between" alignItems="center">
            <Text style={styles.PaymentStyle}>{t("Payment2")}</Text>
            <Text style={styles.PaymentValStyle}>
              $
              {parseFloat(
                paymentReducer.multiTransactionAmount[1].amount
              ).toFixed(2)}
            </Text>
          </HStack>

          {isSchedulePayment3 && (
            <Stack>
              <DividerComponent />
              <HStack my={2} justifyContent="space-between" alignItems="center">
                <Text style={styles.PaymentStyle}>{t("Payment3")}</Text>
                <Text style={styles.PaymentValStyle}>
                  $
                  {parseFloat(
                    paymentReducer.multiTransactionAmount[2].amount
                  ).toFixed(2)}
                </Text>
              </HStack>
            </Stack>
          )}
        </Stack>
      </Accordion>
    </TouchableOpacity>
  );
};

export default MultiSummaryForm;
