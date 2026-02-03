import React from "react";
import { View, Text, HStack, Box, Pressable } from "native-base";
import { IS_MAX_LEND } from "../../../utils/AppUtils";
import { useSelector } from "react-redux";
import styles from "../../styles/ACSReviewAuthorizationStyles";
import { useTranslation } from "react-i18next";
import Moment from "moment";
import { ACSReviewState } from "../Utils/Payment_Types";
import { usePaymentHandler } from "../CustomHooks/usePaymentHandler";

type ReviewAuthorizationHeaderProps = {
  state: ACSReviewState;
  updateState: (updates: Partial<ACSReviewState>) => void;
  isDebitPayment: boolean;
};

const ReviewAuthorizationHeader = ({
  updateState,
  state,
  isDebitPayment,
}: ReviewAuthorizationHeaderProps) => {
  const { paymentReducer } = useSelector((state: any) => state);
  const { t } = useTranslation();
  const { handleACHReviewEditDate, handleReviewEdit, paymentGlobalState } =
    usePaymentHandler();
  const { achMinMultiReviewView } = paymentGlobalState;

  const clickOnPayFrom = () => {
    updateState({ debitPaymentAmount: 0 });
    handleReviewEdit();
  };

  const clickOnDate = () => {
    // if (isDebitPayment) reviewDebitToParentDate(true);
    // else
    if (!isDebitPayment) handleACHReviewEditDate();
  };
  return (
    <View style={{ marginTop: 20 }}>
      <View
        style={styles.ReviewPayFrom}
        backgroundColor="colorTheme.paymentTypeNextModalBGLower"
      >
        <Pressable onPress={() => clickOnPayFrom()}>
          <Box style={styles.boxViewHeight}>
            <HStack mt={IS_MAX_LEND ? 2 : 3} justifyContent="space-between">
              <HStack mx={2}>
                <Text
                  fontWeight="700"
                  fontFamily="fontBrand.reviewPayFrom"
                  color="colorTheme.paymentMethodBoxPayText"
                  fontStyle="normal"
                  style={styles.ReviewPayText}
                >
                  {t("paymentThanksPay")}
                </Text>
              </HStack>
              <View style={styles.amountDateView}>
                <Text
                  color="colorTheme.paymentChargeOffReviewPayOffVal"
                  fontWeight="600"
                  fontFamily="fontBrand.checkingAct"
                  fontStyle="normal"
                  style={styles.ReviewPayText}
                >
                  {isDebitPayment
                    ? `${t("DebitCard")} ${state.maskedDebitNumber}`
                    : `${t("CheckingActAch")} ${state.accountNumber} `}
                </Text>
              </View>
            </HStack>
          </Box>
        </Pressable>
      </View>

      {!achMinMultiReviewView && (
        <View
          style={styles.ReviewPayFrom}
          backgroundColor="colorTheme.paymentTypeNextModalBGLower"
        >
          <Pressable onPress={clickOnDate}>
            <Box style={styles.boxViewHeight}>
              <HStack mt={IS_MAX_LEND ? 2 : 3} justifyContent="space-between">
                <HStack mx={2}>
                  <Text
                    fontWeight="700"
                    fontFamily="fontBrand.reviewPayFrom"
                    color="colorTheme.paymentTypeNextModalText"
                    fontStyle="normal"
                    textTransform="uppercase"
                    style={styles.ReviewPayText}
                  >
                    {`${IS_MAX_LEND ? t("Payment Date") : t("datePay")}`}
                  </Text>
                </HStack>
                <View style={styles.DebitDateView}>
                  <Text
                    color="colorTheme.paymentChargeOffReviewPayOffVal"
                    fontWeight="600"
                    fontFamily="fontBrand.checkingAct"
                    fontStyle="normal"
                    style={styles.CheckingAcctText}
                  >
                    {Moment(paymentReducer.transactionDate).format(
                      "MM/DD/YYYY"
                    )}
                  </Text>
                </View>
              </HStack>
            </Box>
          </Pressable>
        </View>
      )}
    </View>
  );
};

export default ReviewAuthorizationHeader;
