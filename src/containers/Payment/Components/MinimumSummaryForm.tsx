import React from "react";
import { TouchableOpacity, Dimensions } from "react-native";
import { Box, HStack, Text } from "native-base";
import { useTranslation } from "react-i18next";
import { usePaymentStyles } from "../../styles/ACHPaymentAmountStyle";
import { useSelector } from "react-redux";
import { ACHPaymentChargeOffState } from "../Utils/Payment_Types";
import { thousandFormatterMethod } from "../Utils/Payment_Utils";
import { IS_LEVEL_UP } from "../../../utils/AppUtils";
import { usePaymentHandler } from "../CustomHooks/usePaymentHandler";

interface MinimumSummaryFormProps {
  state: ACHPaymentChargeOffState;
}

const MinimumSummaryForm = ({ state }: MinimumSummaryFormProps) => {
  const styles = usePaymentStyles();
  const { paymentReducer } = useSelector((state: any) => state);
  const { t } = useTranslation();
  const { height } = Dimensions.get("window");
  const { isDebitCardMinimumPayCont, debitSplitAmount } = state;

  const { handleDebitMinSummary, handleMinACHSummary, paymentGlobalState } =
    usePaymentHandler();

  const { debitMinSummaryView } = paymentGlobalState;

  const debitMinView = () => {
    if (debitMinSummaryView) {
      handleDebitMinSummary();
    } else {
      handleMinACHSummary();
    }
  };

  return (
    <TouchableOpacity onPress={() => debitMinView()}>
      <Box
        mt={1.5}
        height={height / 18}
        backgroundColor="colorTheme.paymentChargeOffPayOffConBG"
        borderColor="colorTheme.bgColor"
        borderRadius={0}
        borderWidth={0}
        marginBottom={-2}
      >
        <HStack
          height={height / 18}
          flexDirection="row"
          mx={2}
          justifyContent="space-between"
          alignItems="center"
        >
          <Text
            color="colorTheme.paymentChargeOffPayOffContinue"
            fontWeight="500"
            fontFamily="fontBrand.paymentDebitMinValue"
            fontStyle="normal"
            opacity={IS_LEVEL_UP ? 0.5 : null}
            style={styles.paymentPlusHeader}
          >
            {t("MinimumPayment")}
            {"  "}
          </Text>
          {isDebitCardMinimumPayCont ? (
            <Text
              color="colorTheme.paymentChargeOffPayOffContinue"
              fontWeight="700"
              fontFamily="fontBrand.paymentDebitMinValueAmount"
              fontStyle="normal"
              style={styles.paymentPlusHeader}
              opacity={IS_LEVEL_UP ? 0.5 : null}
            >
              {" "}
              $
              {thousandFormatterMethod(parseFloat(debitSplitAmount).toFixed(2))}
            </Text>
          ) : (
            <Text
              color="colorTheme.paymentChargeOffPayOffContinue"
              fontWeight="700"
              fontFamily="fontBrand.paymentDebitMinValueAmount"
              fontStyle="normal"
              style={styles.paymentPlusHeader}
              opacity={IS_LEVEL_UP ? 0.5 : null}
            >
              {" "}
              $
              {thousandFormatterMethod(
                parseFloat(
                  paymentReducer.multiTransactionAmount[0].amount
                ).toFixed(2)
              )}
            </Text>
          )}
        </HStack>
      </Box>
    </TouchableOpacity>
  );
};

export default MinimumSummaryForm;
