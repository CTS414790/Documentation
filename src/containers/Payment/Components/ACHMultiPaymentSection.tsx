import React, { useContext, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Box, HStack, Text, View, Image } from "native-base";
import { Pressable } from "react-native";

import styles from "../../styles/ACSReviewAuthorizationStyles";
import { useSelector } from "react-redux";

import { thousandFormatterMethod } from "../Utils/Payment_Utils";
import Moment from "moment";
import { ImageContext } from "../../../containers/context/context";
import { IS_FAST_FUND } from "../../../utils/AppUtils";
import { usePaymentHandler } from "../CustomHooks/usePaymentHandler";

type ACHMultiPaymentProps = {
  isDelinquency: boolean;
};

type PaymentItemProp = {
  title: string;
  date: string;
  amount: string | number;
  onDateEdit: () => void;
  onAmountEdit: () => void;
  amountValue?: string;
};

type PaymentBoxProp = {
  paymentNumber: number;
  date: string;
  amount: string | number;
  onDateEdit: () => void;
  onAmountEdit: () => void;
  amountValue?: string;
};

const ACHMultiPaymentSection: React.FC<ACHMultiPaymentProps> = ({
  isDelinquency,
}) => {
  const { t } = useTranslation();
  const imageData = useContext(ImageContext).assets;
  const { paymentReducer } = useSelector((state: any) => state);

  const {
    handleACHMutiEditDate,
    handleACHMutiAmountEdit,
    handleACHMultiSecondAmountEditChargeOff,
    handleACHMultiThirdAmountEditChargeOff,
    handleACHThirdDateEdit,
  } = usePaymentHandler();

  const hasThirdPayment =
    !isDelinquency && paymentReducer.multiTransactionAmount[2]?.amount > 0;

  // Payment item component to reduce duplication
  const PaymentItem = ({
    title,
    date,
    amount,
    onDateEdit,
    onAmountEdit,
  }: PaymentItemProp) => (
    <HStack
      justifyContent={"space-between"}
      alignItems={"center"}
      mx={2}
      my={2}
    >
      <Text
        fontWeight="700"
        fontFamily="fontBrand.reviewPayFrom"
        color="colorTheme.paymentChargeOffMultiText"
        style={styles.CheckingAcctText}
      >
        {title}
      </Text>
      <HStack alignItems={"center"}>
        <Text
          color="colorTheme.paymentChargeOffMultiText"
          fontWeight="500"
          fontFamily="fontBrand.checkingAct"
          fontStyle="normal"
          style={styles.CheckingAcctText}
        >
          {title === t("ACSDate") ? date : `$ ${amount}`}
        </Text>
        <Pressable onPress={title === t("ACSDate") ? onDateEdit : onAmountEdit}>
          <Image
            source={imageData.editIcon}
            alt="edit"
            style={styles.dateEditIcon}
            color={title === t("ACSDate") ? "colorTheme.black" : undefined}
          />
        </Pressable>
      </HStack>
    </HStack>
  );

  // Payment box component to reduce duplication
  const PaymentBox = ({
    paymentNumber,
    date,
    amount,
    onDateEdit,
    onAmountEdit,
  }: PaymentBoxProp) => (
    <View
      style={{ marginTop: 5 }}
      backgroundColor="colorTheme.paymentChargeOffMultiReviewBG"
    >
      <Box my={3}>
        <Text
          fontWeight="600"
          fontFamily="fontBrand.paymentTypeEstimatedPay"
          color="colorTheme.paymentChargeOffMultiPaymentReviewBoxText"
          fontStyle="normal"
          mx={2}
          style={styles.ReviewBalanceAmt}
          marginBottom={5}
        >
          {t(`multiPayment${paymentNumber}`)}
        </Text>

        <PaymentItem
          title={t("ACSDate")}
          date={date}
          amount=""
          onDateEdit={onDateEdit}
          onAmountEdit={() => {}}
        />

        <PaymentItem
          title={t("repaymentPayment")}
          date=""
          amount={amount}
          onDateEdit={() => {}}
          onAmountEdit={onAmountEdit}
        />
      </Box>
    </View>
  );

  // Calculate total payment amount
  const totalPaymentAmount = useMemo(() => {
    if (isDelinquency && paymentReducer.missedPaymentDetails.length <= 2) {
      return (
        paymentReducer.missedPaymentDetails[0].balanceAmount +
        paymentReducer.missedPaymentDetails[1].balanceAmount
      ).toFixed(2);
    }

    if (!isDelinquency) {
      const amounts = paymentReducer.multiTransactionAmount;
      const total = amounts.reduce(
        (sum: number, item: any) => sum + parseFloat(item.amount || 0),
        0
      );
      return thousandFormatterMethod(total.toFixed(2));
    }
    return "0.00";
  }, [isDelinquency, paymentReducer]);

  return (
    <View>
      {/* Payment 1 */}
      <PaymentBox
        paymentNumber={1}
        date={paymentReducer.multiViewTransactionDate[0].date}
        amount={
          !isDelinquency
            ? thousandFormatterMethod(
                paymentReducer.multiTransactionAmount[0].amount
              )
            : paymentReducer.missedPaymentDetails[0].balanceAmount
        }
        onDateEdit={() => handleACHMutiEditDate(true)}
        onAmountEdit={() => handleACHMutiAmountEdit(true)}
      />

      {/* Payment 2 */}
      <PaymentBox
        paymentNumber={2}
        date={paymentReducer.multiViewTransactionDate[1].date}
        amount={
          !isDelinquency
            ? thousandFormatterMethod(
                paymentReducer.multiTransactionAmount[1].amount
              )
            : paymentReducer.missedPaymentDetails[1].balanceAmount
        }
        onDateEdit={() => handleACHMutiEditDate(false)}
        onAmountEdit={handleACHMultiSecondAmountEditChargeOff}
      />

      {/* Payment 3 (if applicable) */}
      {hasThirdPayment && (
        <PaymentBox
          paymentNumber={3}
          date={paymentReducer.multiViewTransactionDate[2].date}
          amount={thousandFormatterMethod(
            parseFloat(paymentReducer.multiTransactionAmount[2].amount).toFixed(
              2
            )
          )}
          onDateEdit={handleACHThirdDateEdit}
          onAmountEdit={handleACHMultiThirdAmountEditChargeOff}
        />
      )}

      {/* Total Payment Section */}
      <View
        backgroundColor="colorTheme.reviewLowerBox"
        borderWidth={IS_FAST_FUND ? 1 : null}
        borderColor={IS_FAST_FUND ? "#A5A5A5" : null}
        style={{ marginTop: 5 }}
      >
        <HStack
          my={5}
          mx={2}
          justifyContent="space-between"
          alignItems="center"
        >
          <Text
            color="colorTheme.paymentChargeOffTotalPay"
            fontWeight={isDelinquency ? "200" : "700"}
            fontFamily="fontBrand.totalPay"
            fontStyle="normal"
            style={styles.ReviewBalanceAmt}
          >
            {t("TotalPayments")}
          </Text>

          <Text
            color="colorTheme.paymentChargeOffTotalPayText"
            fontWeight="700"
            fontFamily="fontBrand.totalPaymentData"
            fontStyle="normal"
            style={styles.ReviewBalanceAmt}
          >
            ${totalPaymentAmount}
          </Text>
        </HStack>
      </View>
    </View>
  );
};

export default ACHMultiPaymentSection;
