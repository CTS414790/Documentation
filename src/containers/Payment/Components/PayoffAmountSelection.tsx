import React, { useContext, useMemo, useState } from "react";
import {
  View,
  TouchableOpacity,
  Image,
  Pressable,
  Platform,
} from "react-native";
import { Box, Stack, HStack, Text, Divider } from "native-base";
import { useTranslation } from "react-i18next";
import { usePaymentStyles } from "../../styles/ACHPaymentAmountStyle";
import { ImageContext } from "../../../containers/context/context";
import { useSelector } from "react-redux";
import { ACHPaymentChargeOffState } from "../Utils/Payment_Types";
import { thousandFormatterMethod } from "../Utils/Payment_Utils";
import { IS_MAX_LEND } from "../../../utils/AppUtils";
import { usePaymentHandler } from "../CustomHooks/usePaymentHandler";
import ContinueAndCancelLayout from "./ContinueAndCancelLayout";

interface DebitViewFormProps {
  updateState?: (updates: Partial<ACHPaymentChargeOffState>) => void;
}

const PayoffAmountSelection = ({ updateState }: DebitViewFormProps) => {
  const styles = usePaymentStyles();

  const {
    handlePayoffActiveDropdown,
    handlePayoffAmount,
    handleAmountInactive,
    handlePayoffACHAmount,
    paymentGlobalState,
  } = usePaymentHandler();

  const { t } = useTranslation();
  const { assets: imageData } = useContext(ImageContext);

  const { amountPayOffDebitView, amountPayOffACHView, payOffContinueBtn } =
    paymentGlobalState;
  const [showMore, setShowMore] = useState(false);

  const { paymentReducer } = useSelector((state: any) => state);
  const formattedCurrentLoan = thousandFormatterMethod(
    paymentReducer.paymentdetails.totalBalanceAmount.toFixed(2)
  );
  const formattedFeeSavings = thousandFormatterMethod(
    paymentReducer.paymentdetails.totalRebateAmount.toFixed(2)
  );

  const resetIsShowmore = () => {
    setShowMore((prev) => !prev);
  };

  const payoffLoanContinue = () => {
    payOffContinueBtn ? handlePayoffAmount() : handlePayoffACHAmount();
    updateState &&
      updateState({
        isPayOffLoanCont: true,
      });
  };

  const resetPayOffLoanForChargeOff = () => {
    handleAmountInactive();
  };

  const formattedPayoffAmount = useMemo(
    () =>
      thousandFormatterMethod(
        (
          paymentReducer.paymentdetails.totalBalanceAmount -
          paymentReducer.paymentdetails.totalRebateAmount
        ).toFixed(2)
      ),
    [
      paymentReducer.paymentdetails.totalBalanceAmount,
      paymentReducer.paymentdetails.totalRebateAmount,
    ]
  );

  const renderText = () => (
    <>
      {amountPayOffDebitView && (
        <Stack my={2} mx={1}>
          <Text style={styles.payoffHeaderText}>{t("PayoffWithDebit")}</Text>
        </Stack>
      )}

      {amountPayOffACHView && (
        <Stack my={2} mx={1}>
          <Text style={styles.payoffHeaderText}>
            {t("PayoffWithACH")}{" "}
            {!showMore ? (
              <Text onPress={resetIsShowmore} style={styles.moreLessText}>
                {t("More")}
              </Text>
            ) : null}
            {showMore && (
              <Text style={styles.payoffHeaderText}>
                {t("PayoffWithACH2")}{" "}
                <Text onPress={resetIsShowmore} style={styles.lessText}>
                  {t("less")}
                </Text>
              </Text>
            )}
          </Text>
        </Stack>
      )}
    </>
  );

  const renderPaymentSummary = () => (
    <Stack mx={0} bg={IS_MAX_LEND ? "#19351e" : "transparent"}>
      <Box mt={2} mx={2}>
        <HStack
          justifyContent="space-between"
          alignItems="center"
          marginBottom="2"
        >
          <Text style={styles.currentLoanText}>{t("CurrentLoanBal")}</Text>
          <Text style={styles.currentLoanValue}>${formattedCurrentLoan}</Text>
        </HStack>
      </Box>

      {paymentReducer.paymentdetails.totalRebateAmount > 0 && (
        <Box my={1} mx={2}>
          <HStack justifyContent="space-between" alignItems="center">
            <Text style={styles.feeSavingsText}>{t("FeeSavings")}</Text>
            <Text style={styles.feeSavingsValue}>- ${formattedFeeSavings}</Text>
          </HStack>
        </Box>
      )}

      <Divider style={styles.payoffDivider} />

      <Box mt={1} mx={2}>
        <HStack justifyContent="space-between" alignItems="center">
          <Text style={styles.estimatedPayText}>{t("EstimatedPay")}</Text>
          <Text style={styles.estimatedPayValue}>${formattedPayoffAmount}</Text>
        </HStack>
      </Box>
    </Stack>
  );

  return (
    <View>
      {renderText()}
      <View>
        <View>
          <TouchableOpacity
            onPress={() => handlePayoffActiveDropdown(amountPayOffDebitView)}
          >
            <View style={styles.payoffSummaryHeader}>
              <Text style={styles.payoffTitle}>{t("PayOffLoan")}</Text>
              <HStack mt={Platform.OS === "android" ? null : 1.5}>
                <Text style={styles.payoffAmount}>
                  ${formattedPayoffAmount}
                </Text>
                <Pressable style={styles.payoffDropdownIcon}>
                  <Image
                    source={imageData.arrowUpIcon}
                    style={styles.payOffDropIcon}
                  />
                </Pressable>
              </HStack>
            </View>
          </TouchableOpacity>

          {renderPaymentSummary()}
          <ContinueAndCancelLayout
            isContinueDisabled={false}
            onPressContinue={payoffLoanContinue}
            onPressCancel={resetPayOffLoanForChargeOff}
          />
        </View>
      </View>
    </View>
  );
};

export default PayoffAmountSelection;
