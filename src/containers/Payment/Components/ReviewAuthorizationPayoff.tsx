import React from "react";
import { useTranslation } from "react-i18next";
import { Text, View, Divider } from "native-base";
import { Dimensions, Pressable } from "react-native";
import styles from "../../styles/ACSReviewAuthorizationStyles";
import { useSelector } from "react-redux";
import { thousandFormatterMethod } from "../Utils/Payment_Utils";
import { IS_FAST_FUND, IS_LEVEL_UP } from "../../../utils/AppUtils";
import { usePaymentHandler } from "../CustomHooks/usePaymentHandler";

const { height } = Dimensions.get("window");

type ReviewAuthorizationPayoffProps = {
  isDebitPayment: boolean;
};

const ReviewAuthorizationPayoff: React.FC<ReviewAuthorizationPayoffProps> = ({
  isDebitPayment,
}) => {
  const { t } = useTranslation();
  const { paymentReducer } = useSelector((state: any) => state);

  const { handleReviewACHEditAmount, handlReviewDebitEditAmount } =
    usePaymentHandler();

  const onPaymentClick = () => {
    if (isDebitPayment) handlReviewDebitEditAmount();
    else handleReviewACHEditAmount();
  };

  return (
    <View
      backgroundColor="colorTheme.reviewLowerBox"
      borderWidth={IS_FAST_FUND || IS_LEVEL_UP ? 1 : null}
      borderColor={IS_FAST_FUND ? "#A5A5A5" : IS_LEVEL_UP ? "#ffffff" : null}
      style={{ marginTop: 5 }}
    >
      <Pressable onPress={onPaymentClick}>
        <Text
          fontWeight="700"
          fontFamily="fontBrand.reviewPayFrom"
          color="colorTheme.paymentChargeOffMultiReviewBoxText"
          fontStyle="normal"
          textTransform="uppercase"
          style={styles.ReviewBalanceAmt}
          marginTop={3}
          marginLeft={2}
        >
          {t("repaymentPayment")}
        </Text>

        <View style={styles.outerViewStyle}>
          <Text
            color="colorTheme.paymentChargeOffReviewCurBal"
            fontWeight="700"
            fontFamily="fontBrand.reviewPlusNext"
            fontStyle="normal"
            style={styles.ReviewPayText}
          >
            {t("CurrentLoanBal")}
          </Text>
          <Text
            color="colorTheme.paymentChargeOffReviewCurBal"
            fontWeight="400"
            fontFamily="fontBrand.reviewPlusNextAmount"
            fontStyle="normal"
            style={styles.ReviewBalanceAmt}
          >
            $
            {thousandFormatterMethod(
              paymentReducer.paymentdetails.totalBalanceAmount.toFixed(2)
            )}
          </Text>
        </View>

        {paymentReducer.paymentdetails.totalRebateAmount > 0 && (
          <View style={styles.outerViewStyle}>
            <Text
              color="colorTheme.paymentChargeOffReviewPayOffValFee"
              fontWeight="700"
              fontFamily="fontBrand.reviewAdditionalAmt"
              fontStyle="normal"
              style={styles.ReviewPayText}
            >
              {t("FeeSavings")}
            </Text>
            <Text
              color="colorTheme.paymentChargeOffReviewPayOffValFee"
              fontWeight="400"
              fontFamily="fontBrand.reviewPlusNextAmount"
              fontStyle="normal"
              style={styles.ReviewBalanceAmt}
            >
              - $
              {thousandFormatterMethod(
                paymentReducer.paymentdetails.totalRebateAmount.toFixed(2)
              )}
            </Text>
          </View>
        )}

        <Divider
          mt={3}
          height={height * 0.0015}
          width={300}
          alignSelf="flex-end"
          backgroundColor="colorTheme.reviewDivider"
          right={3}
        />

        <View style={styles.outerViewStyle}>
          <Text
            color="colorTheme.paymentChargeOffReviewPayOffText"
            fontWeight="700"
            fontFamily="fontBrand.totalPay"
            fontStyle="normal"
            style={styles.ReviewPayOffTextTitle}
          >
            {t("ReviewPayoff")}{" "}
          </Text>

          <Text
            color="colorTheme.paymentChargeOffReviewPayOffText"
            fontWeight="600"
            fontFamily="fontBrand.totalPaymentData"
            fontStyle="normal"
            style={styles.ReviewPayOffAmt}
          >
            $
            {thousandFormatterMethod(
              (
                paymentReducer.paymentdetails.totalBalanceAmount -
                paymentReducer.paymentdetails.totalRebateAmount
              ).toFixed(2)
            )}
          </Text>
        </View>
      </Pressable>
    </View>
  );
};

export default ReviewAuthorizationPayoff;
