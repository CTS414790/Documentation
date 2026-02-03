import React from "react";
import { useTranslation } from "react-i18next";
import { HStack, Text, View } from "native-base";
import { Platform, Pressable } from "react-native";
import styles from "../../styles/ACSReviewAuthorizationStyles";
import { useSelector } from "react-redux";
import { thousandFormatterMethod } from "../Utils/Payment_Utils";
import { IS_FAST_FUND, IS_LEVEL_UP } from "../../../utils/AppUtils";
import { usePaymentHandler } from "../CustomHooks/usePaymentHandler";

type MinimumPaymentSectionProps = {
  isDeliquency: boolean;
};

const ACHMinimumPaymentSection: React.FC<MinimumPaymentSectionProps> = ({
  isDeliquency,
}) => {
  const { t } = useTranslation();
  const { paymentReducer } = useSelector((state: any) => state);
  const { handleReviewACHMinEditAmount } = usePaymentHandler();

  return (
    <View
      backgroundColor="colorTheme.reviewLowerBox"
      borderWidth={IS_FAST_FUND || IS_LEVEL_UP ? 1 : null}
      borderColor={IS_FAST_FUND ? "#A5A5A5" : IS_LEVEL_UP ? "#85f2a0" : null}
      style={{ marginTop: 5 }}
    >
      <Pressable onPress={handleReviewACHMinEditAmount}>
        {/* Review Minimum Payment Amount Start */}

        <HStack mt={3} mx={2} justifyContent="space-between">
          <Text
            fontWeight="700"
            fontFamily="fontBrand.reviewPayFrom"
            color="colorTheme.paymentChargeOffAmtText"
            fontStyle="normal"
            textAlign="center"
            style={styles.ReviewPayText}
            textTransform="uppercase"
          >
            {t("repaymentPayment")}
          </Text>

          {isDeliquency && (
            <Text
              color="colorTheme.paymentChargeOffMultiReviewAmount"
              fontWeight="400"
              fontFamily="fontBrand.reviewRepaymentPayment"
              fontStyle="normal"
              style={styles.ReviewBalanceAmt}
              marginRight={Platform.OS === "android" ? "7%" : "7%"}
            >
              $
              {thousandFormatterMethod(
                paymentReducer.missedPaymentDetails[0].balanceAmount.toFixed(2)
              )}
            </Text>
          )}
          {!isDeliquency && (
            <Text
              color="colorTheme.paymentChargeOffMultiReviewAmount"
              fontWeight="700"
              fontFamily="fontBrand.reviewRepaymentPayment"
              fontStyle="normal"
              style={styles.ReviewBalanceAmt}
              marginRight={Platform.OS === "android" ? "6%" : "7%"}
            >
              $
              {thousandFormatterMethod(
                parseFloat(
                  paymentReducer.multiTransactionAmount[0].amount
                ).toFixed(2)
              )}
            </Text>
          )}
        </HStack>
      </Pressable>
    </View>
  );
};
export default ACHMinimumPaymentSection;
