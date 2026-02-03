import React from "react";
import { useTranslation } from "react-i18next";
import { HStack, Text, View } from "native-base";
import { Pressable } from "react-native";
import styles from "../../styles/ACSReviewAuthorizationStyles";
import { useSelector } from "react-redux";
import { thousandFormatterMethod } from "../Utils/Payment_Utils";
import { IS_FAST_FUND, IS_LEVEL_UP } from "../../../utils/AppUtils";
import { usePaymentHandler } from "../CustomHooks/usePaymentHandler";

type MinimumPaymentSectionProps = {
  isDeliquency: boolean;
};

const DebitMinimumPaymentSection = ({
  isDeliquency,
}: MinimumPaymentSectionProps) => {
  const { t } = useTranslation();
  const { paymentReducer } = useSelector((state: any) => state);
  const { handleDebitMinAmountEdit } = usePaymentHandler();

  return (
    <View
      backgroundColor="colorTheme.reviewLowerBox"
      borderWidth={IS_FAST_FUND || IS_LEVEL_UP ? 1 : null}
      borderColor={IS_FAST_FUND ? "#A5A5A5" : IS_LEVEL_UP ? "#85f2a0" : null}
      style={{ marginTop: 5 }}
    >
      <Pressable onPress={handleDebitMinAmountEdit}>
        {/* Review For Debit Card Minimum Payment Amount Start */}
        <HStack mx={2} mt={3} justifyContent="space-between">
          <Text
            fontWeight="700"
            fontFamily="fontBrand.reviewPayFrom"
            color="colorTheme.paymentChargeOffAmtText"
            fontStyle="normal"
            style={styles.ReviewPayText}
            textTransform="uppercase"
          >
            {t("repaymentPayment")}
          </Text>
          {/* add logic for delinquency for showing Payment Amount */}
          {isDeliquency && (
            <Text
              color="colorTheme.paymentTypeExpandTotalValue"
              fontWeight="700"
              fontFamily="fontBrand.ReviewPaymentTitle"
              fontStyle="normal"
              style={styles.ReviewPayText}
            >
              $
              {thousandFormatterMethod(
                paymentReducer.missedPaymentDetails[0].balanceAmount.toFixed(2)
              )}
            </Text>
          )}

          {!isDeliquency && (
            <Text
              color="colorTheme.paymentTypeExpandTotalValue"
              fontWeight="700"
              fontFamily="fontBrand.ReviewPaymentTitle"
              fontStyle="normal"
              style={styles.ReviewPayText}
            >
              $
              {thousandFormatterMethod(
                paymentReducer.multiTransactionAmount
                  .slice(0, paymentReducer.multiTransactionAmount.length)
                  .reduce(
                    (sum: number, item: any) => sum + parseFloat(item.amount),
                    0
                  )
                  .toFixed(2)
              )}
            </Text>
          )}
        </HStack>
      </Pressable>
    </View>
  );
};

export default DebitMinimumPaymentSection;
