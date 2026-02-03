import { TouchableOpacity, Dimensions, Platform } from "react-native";
import { Box, Stack, HStack, Text, Divider } from "native-base";
import { useTranslation } from "react-i18next";
import { usePaymentStyles } from "../../styles/ACHPaymentAmountStyle";
import { useSelector } from "react-redux";
import { thousandFormatterMethod } from "../Utils/Payment_Utils";
import { IS_LEVEL_UP } from "../../../utils/AppUtils";
import { isLargeIphone } from "../../../containers/styles/iPhoneScreens";
import { usePaymentHandler } from "../CustomHooks/usePaymentHandler";

const PayoffSummaryForm = () => {
  const styles = usePaymentStyles();
  const { paymentReducer } = useSelector((state: any) => state);
  const { t } = useTranslation();
  const isiPhoneLarge = isLargeIphone();
  const { height } = Dimensions.get("window");

  const {
    handlePayOffACHSummary,
    handlePayoffDebitSummary,
    paymentGlobalState,
  } = usePaymentHandler();

  const { achPayOffSummaryView } = paymentGlobalState;

  const debitMinView = () => {
    if (achPayOffSummaryView) {
      handlePayOffACHSummary();
    } else {
      handlePayoffDebitSummary();
    }
  };

  return (
    <TouchableOpacity onPress={() => debitMinView()}>
      <Box
        backgroundColor="colorTheme.paymentChargeOffPayOffBG"
        borderColor="colorTheme.bgColor"
        borderRadius={0}
        borderWidth={0}
        mt={1}
        zIndex={1}
        marginBottom={Platform.OS === "android" ? -2 : -9}
        opacity={IS_LEVEL_UP ? 1 : 1}
      >
        <HStack my={1.5} mx={2} justifyContent="space-between" zIndex={8}>
          <Text
            style={styles.nextPayment}
            fontFamily="fontBrand.paymentAmountFeeTitle"
            fontStyle="normal"
            textTransform="uppercase"
            fontWeight="700"
            color="colorTheme.PayOffLoanHeader"
            opacity={IS_LEVEL_UP ? 0.5 : null}
          >
            {t("PayOffLoan")}{" "}
          </Text>
          <Text
            style={styles.payOffValueAmount}
            fontFamily="fontBrand.paymentAmountFeeData"
            fontStyle="normal"
            opacity={IS_LEVEL_UP ? 0.5 : null}
            fontWeight="700"
            textTransform="uppercase"
            color="colorTheme.PayOffLoanHeader"
            left={1}
          >
            $
            {thousandFormatterMethod(
              (
                paymentReducer.paymentdetails.totalBalanceAmount -
                paymentReducer.paymentdetails.totalRebateAmount
              ).toFixed(2)
            )}{" "}
          </Text>
        </HStack>
        <Divider
          mt={0}
          height={height * 0.001}
          alignSelf="center"
          width={"96%"}
          backgroundColor="colorTheme.dividerColor3"
        />
        <Stack mx={2}>
          <HStack pt={1} justifyContent="space-between">
            <Text
              style={styles.nextPaymentAmtTitle}
              color="colorTheme.paymentChargeOffPayOffContinue"
              fontFamily="fontBrand.paymentAmountEstimatedPayData"
              fontStyle="normal"
              fontWeight="500"
              opacity={IS_LEVEL_UP ? 0.5 : null}
            >
              {t("CurrentLoanBal")}
            </Text>
            <Text
              style={{
                fontSize:
                  Platform.OS === "android" ? 16 : isiPhoneLarge ? 16 : 14,
                marginTop: Platform.OS === "android" ? -2 : 0,
              }}
              color="colorTheme.paymentChargeOffPayOffContinue"
              fontFamily="fontBrand.paymentAmountFeeData"
              alignSelf="center"
              fontStyle="normal"
              opacity={IS_LEVEL_UP ? 0.5 : null}
              fontWeight="700"
            >
              $
              {thousandFormatterMethod(
                paymentReducer.paymentdetails.totalBalanceAmount.toFixed(2)
              )}
            </Text>
          </HStack>
          {paymentReducer.paymentdetails.totalRebateAmount > 0 && (
            <HStack pt={0} justifyContent="space-between">
              <Text
                style={styles.payOffLoanText}
                color="colorTheme.paymentChargeOffPayOffContinue"
                fontFamily="fontBrand.paymentAmountEstimatedPayData"
                fontStyle="normal"
                // textTransform="uppercase"
                fontWeight="400"
                mt={1}
                opacity={IS_LEVEL_UP ? 0.5 : null}
              >
                {t("FeeSavings")}
              </Text>
              <Text
                style={styles.loanBalanceValue2}
                color="colorTheme.paymentChargeOffPayOffContinue"
                fontFamily="fontBrand.paymentAmountFeeData"
                fontStyle="normal"
                fontWeight="700"
                opacity={IS_LEVEL_UP ? 0.5 : null}
              >
                -$
                {thousandFormatterMethod(
                  paymentReducer.paymentdetails.totalRebateAmount.toFixed(2)
                )}
              </Text>
            </HStack>
          )}
          <Divider
            mt={1}
            height={height * 0.001}
            alignSelf="center"
            backgroundColor="colorTheme.dividerColor3"
          />
          <Stack mt={1} bottom={1}>
            <HStack justifyContent="space-between" height={30}>
              <Text
                style={styles.payOffLoanTextPay}
                color="colorTheme.paymentChargeOffPayOffContinue"
                fontFamily="fontBrand.paymentAmountEstimatedPayData"
                fontStyle="normal"
                fontWeight="700"
                alignSelf="flex-start"
                top={1.5}
                opacity={IS_LEVEL_UP ? 0.5 : null}
              >
                {t("EstimatedPay")}
              </Text>

              <Text
                style={[
                  styles.estimatePayValue,
                  {
                    fontSize:
                      Platform.OS === "android" ? 18 : isiPhoneLarge ? 20 : 18,
                  },
                ]}
                color="colorTheme.paymentChargeOffPayOffContinue"
                fontFamily="fontBrand.paymentAmountFeeData"
                fontStyle="normal"
                fontWeight="700"
                paddingTop={1.5}
                opacity={IS_LEVEL_UP ? 0.5 : null}
              >
                $
                {thousandFormatterMethod(
                  (
                    paymentReducer.paymentdetails.totalBalanceAmount -
                    paymentReducer.paymentdetails.totalRebateAmount
                  ).toFixed(2)
                )}
              </Text>
            </HStack>
          </Stack>
        </Stack>
      </Box>
    </TouchableOpacity>
  );
};
export default PayoffSummaryForm;
