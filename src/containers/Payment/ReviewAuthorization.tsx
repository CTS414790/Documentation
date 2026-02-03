import { Box, HStack, View, Text } from "native-base";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Platform, TouchableOpacity } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import * as PaymentServices from "../../services/PaymentServices";
import {
  PAYMENT_DETAILS,
  POST_PAYMENT_DETAILS_RESPONSE,
  RESET_REVIEWFLAG,
} from "../../store/actions/payment/types";
import {
  maskedAccountNumberValidator,
  thousandFormatter,
} from "../../utils/validator";
import styles from "../styles/ReviewAuthorisationStyles";
import TextComponent from "../../containers/Screens/CustomComponents/TextComponent";
import Moment from "moment";
import { isLargeIphone } from "../../containers/styles/iPhoneScreens";
import PaymentTitle from "./Components/PaymentTitle";
import { usePaymentHandler } from "./CustomHooks/usePaymentHandler";
import ContinueAndCancelLayout from "./Components/ContinueAndCancelLayout";
import DividerComponent from "./Components/DividerComponent";

const isiPhoneLarge = isLargeIphone();

const ReviewAuthorization = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { paymentReducer, tokenReducer, homeReducer } = useSelector(
    (state: any) => state,
  );

  const {
    paymentGlobalState,
    handleReviewPlus,
    handleReviewPayoff,
    handleReviewCancel,
    handleReviewPaymentMethod,
    handleReviewPaymentType,
    handleReviewPaymentTypePlusStatus,
    handleReviewPaymentDate,
    handlReviewPaymentPlusDate,
  } = usePaymentHandler();

  const { reviewPlusComponentStatus } = paymentGlobalState;

  const [accountNumber, setAccountNumber] = useState("");
  const [routingNumber, setRoutingNumber] = useState("");
  const [apiAccountNumber, setApiAccountNumber] = useState("");

  useEffect(() => {
    const initializeData = () => {
      // Set routing number
      if (paymentReducer.paymentdetails.bankAccounts) {
        const bankDetails = paymentReducer.paymentdetails.bankAccounts[0];
        setRoutingNumber(bankDetails.routingNumber);
        setAccountNumber(
          maskedAccountNumberValidator(bankDetails.accountNumber),
        );
        setApiAccountNumber(bankDetails.accountNumber);
      }

      // Set masked account number
    };

    initializeData();
  }, []);

  const resetPayoffPaymentPage = (resetReviewFlag: boolean) => {
    dispatch({ type: RESET_REVIEWFLAG, payload: { resetReviewFlag } });
  };
  const handleResetPayment = async () => {
    resetPayoffPaymentPage(true);
    handleReviewCancel(true);
  };

  const handleSubmitPaymentPlus = async () => {
    const paymentPlus = await PaymentServices.postPayment(
      tokenReducer.token,
      "A",
      "R",
      paymentReducer.transactionDate,
      homeReducer.storedHomeData.accountHeader.applNo,
      paymentReducer.totalPaymentAmount,
      routingNumber,
      apiAccountNumber,
      "C",
      false,
    );

    if (!paymentPlus) {
      dispatch({
        type: PAYMENT_DETAILS,
        payload: { storedPaymentData: undefined },
      });
    } else if (paymentPlus.data) {
      dispatch({
        type: POST_PAYMENT_DETAILS_RESPONSE,
        payload: { postPaymentDetails: paymentPlus.data },
      });
      handleReviewPlus(true);
    }
  };

  const handleSubmitPaymentPayOffLoan = async () => {
    const totalPayOffBalanceAmount =
      paymentReducer.transactionDate ===
      paymentReducer.paymentdetails.loanDueDate
        ? parseFloat(paymentReducer.paymentdetails.totalBalanceAmount).toFixed(
            2,
          )
        : (
            paymentReducer.paymentdetails.totalBalanceAmount -
            paymentReducer.paymentdetails.totalRebateAmount
          ).toFixed(2);

    const payOffLoan = await PaymentServices.postPayment(
      tokenReducer.token,
      "A",
      "F",
      paymentReducer.transactionDate,
      homeReducer.storedHomeData.accountHeader.applNo,
      totalPayOffBalanceAmount,
      routingNumber,
      apiAccountNumber,
      "C",
      false,
    );

    if (!payOffLoan) {
      dispatch({
        type: PAYMENT_DETAILS,
        payload: { storedPaymentData: undefined },
      });
    } else if (payOffLoan.data) {
      dispatch({
        type: POST_PAYMENT_DETAILS_RESPONSE,
        payload: { postPaymentDetails: payOffLoan.data },
      });
      handleReviewPayoff(true);
    }
  };

  const renderPaymentMethodRow = () => (
    <View
      style={[styles.ReviewPayFrom, { marginTop: 20 }]}
      backgroundColor="colorTheme.reviewUpperBox"
    >
      <TouchableOpacity
        onPress={() => {
          if (reviewPlusComponentStatus) {
            resetPayoffPaymentPage(true);
          }
          handleReviewPaymentMethod(true);
        }}
      >
        <Box style={{ height: 45, justifyContent: "center" }}>
          <HStack mx={3} justifyContent="space-between" alignItems="center">
            <TextComponent
              content={t("method")}
              fontWeight="700"
              fontFamily="fontBrand.reviewPayFrom"
              color="colorTheme.paymentTypeNextModalText"
              style={styles.ReviewPayText}
              textTransform="uppercase"
            />
            <TextComponent
              content={`${t("CheckingAct")} ${accountNumber}`}
              color="colorTheme.paymentTypeModalValue"
              fontWeight="500"
              fontFamily="fontBrand.checkingAct"
              style={styles.ReviewPayText}
              textTransform="uppercase"
            />
          </HStack>
        </Box>
      </TouchableOpacity>
    </View>
  );

  const renderPaymentDateRow = () => (
    <View
      style={styles.ReviewPayFrom}
      backgroundColor="colorTheme.reviewUpperBox"
    >
      <TouchableOpacity
        onPress={() => {
          if (reviewPlusComponentStatus) {
            handleReviewPaymentDate(true);
          } else {
            resetPayoffPaymentPage(true);
            handlReviewPaymentPlusDate(true);
          }
        }}
      >
        <Box style={{ height: 45, justifyContent: "center" }}>
          <HStack mx={3} justifyContent="space-between" alignItems="center">
            <TextComponent
              content={t("Date")}
              fontWeight="700"
              fontFamily="fontBrand.reviewPayFrom"
              color="colorTheme.paymentTypeNextModalText"
              style={styles.ReviewPayText}
              textTransform="uppercase"
            />
            <TextComponent
              content={Moment(paymentReducer.transactionDate).format(
                "MM/DD/YYYY",
              )}
              color="colorTheme.paymentTypeModalValue"
              fontWeight="500"
              fontFamily="fontBrand.checkingAct"
              style={styles.CheckingAcctText}
            />
          </HStack>
        </Box>
      </TouchableOpacity>
    </View>
  );

  const renderPayOffSection = () => (
    <View style={{ marginTop: 5 }}>
      <TouchableOpacity
        onPress={() => {
          resetPayoffPaymentPage(true);
          handleReviewPaymentType(true);
        }}
      >
        <View
          borderColor="colorTheme.paymentReviewPlusBorder"
          backgroundColor="colorTheme.paymentTypeNextModaAmountlBG"
          borderWidth={1}
        >
          {/* Payoff view content */}
          <HStack mx={3} mt={3} justifyContent="space-between">
            <TextComponent
              content={t("repaymentPayment")}
              fontWeight="700"
              fontFamily="fontBrand.reviewPayFrom"
              color="colorTheme.paymentReviewPlusAmount"
              style={styles.ReviewPayText}
              textTransform="uppercase"
            />
          </HStack>

          <View style={styles.innerNextParentView}>
            <View>
              <TextComponent
                content={t("CurrentLoanBal")}
                alignSelf="flex-end"
                color="colorTheme.paymentTypeNextExpandTextReview"
                fontWeight="400"
                fontFamily="fontBrand.reviewPlusNext"
                style={styles.ReviewPayText}
                marginBottom={2}
              />
            </View>
            <View style={styles.reviewNextDataView}>
              <TextComponent
                content={`$${thousandFormatter(
                  paymentReducer.paymentdetails.totalBalanceAmount.toFixed(2),
                )}`}
                alignSelf="flex-end"
                color="colorTheme.paymentTypeNextExpandTextReview"
                fontWeight="300"
                fontFamily="fontBrand.reviewPlusNextAmount"
                fontStyle="italic"
                style={styles.ReviewBalanceAmt}
                marginBottom={2}
              />
            </View>
          </View>

          <View style={styles.innerNextParentView}>
            <View>
              <TextComponent
                content={t("FeeSavings")}
                alignSelf="flex-end"
                color="colorTheme.paymentTypeNextExpandTextFeeReview"
                fontWeight="700"
                fontFamily="fontBrand.reviewAdditionalAmt"
                style={styles.ReviewPayText}
              />
            </View>

            <View style={styles.reviewNextDataView}>
              {paymentReducer.transactionDate ===
              paymentReducer.paymentdetails.loanDueDate ? (
                <TextComponent
                  content={t("- $0")}
                  color="colorTheme.paymentTypeNextExpandTextFeeReview"
                  fontWeight="700"
                  fontStyle="italic"
                  fontFamily="fontBrand.reviewPlusBold"
                  style={styles.ReviewBalanceAmt}
                  alignSelf="flex-end"
                />
              ) : (
                <TextComponent
                  content={`$${thousandFormatter(
                    parseFloat(
                      paymentReducer.paymentdetails.totalRebateAmount,
                    ).toFixed(2),
                  )}`}
                  color="colorTheme.paymentTypeNextExpandTextFeeReview"
                  fontWeight="700"
                  fontStyle="italic"
                  fontFamily="fontBrand.reviewPlusBold"
                  style={styles.ReviewBalanceAmt}
                  alignSelf="flex-end"
                />
              )}
            </View>
          </View>

          <View style={styles.innerNextParentView}>
            <View>
              <TextComponent
                content={t("LoanPayoff")}
                alignSelf="flex-end"
                color="colorTheme.paymentTypeNextExpandTextReview"
                fontWeight="700"
                fontFamily="fontBrand.reviewPlusNext"
                style={styles.ReviewBalanceAmt}
              />
            </View>
            <View style={styles.reviewNextDataView}>
              <TextComponent
                content={
                  paymentReducer.transactionDate ===
                  paymentReducer.paymentdetails.loanDueDate
                    ? `$${thousandFormatter(
                        parseFloat(
                          paymentReducer.paymentdetails.totalBalanceAmount,
                        ).toFixed(2),
                      )}`
                    : `$${thousandFormatter(
                        (
                          paymentReducer.paymentdetails.totalBalanceAmount -
                          paymentReducer.paymentdetails.totalRebateAmount
                        ).toFixed(2),
                      )}`
                }
                color={
                  paymentReducer.transactionDate ===
                  paymentReducer.paymentdetails.loanDueDate
                    ? "colorTheme.paymentTypeNextExpandTextReview"
                    : "colorTheme.paymentTypeLoanAmt"
                }
                fontWeight="700"
                fontFamily="fontBrand.reviewPlusBold"
                style={styles.ReviewPayOffAmt}
              />
            </View>
          </View>

          <HStack
            alignSelf="center"
            mx={4}
            my={Platform.OS === "android" ? 4 : isiPhoneLarge ? 4 : 3}
          >
            <TextComponent
              content={`${t("ReviewPayoffPaymentDate")} ${Moment(
                paymentReducer.transactionDate,
              ).format("MM/DD/YYYY")}, ${t("ReviewPayoffPaymentDateSelected")}`}
              textAlign="center"
              color="colorTheme.paymentTypeNextExpandTextReview"
              fontWeight="100"
              fontFamily="fontBrand.reviewPlusNext"
              fontStyle="italic"
              style={styles.ReviewBalanceAmt}
            />
          </HStack>
        </View>
      </TouchableOpacity>
    </View>
  );

  const renderPlusSection = () => (
    <View style={{ marginTop: 5 }}>
      <TouchableOpacity onPress={() => handleReviewPaymentTypePlusStatus(true)}>
        <View
          borderColor="colorTheme.paymentReviewPlusBorder"
          backgroundColor="colorTheme.paymentTypeNextModaAmountlBG"
          borderWidth={1}
          style={{
            paddingBottom: 40,
          }}
        >
          <View style={styles.innerPlusParent}>
            <View style={{ width: "30%" }}>
              <HStack mx={3} mt={3}>
                <Text
                  fontWeight="700"
                  fontFamily="fontBrand.reviewPayFrom"
                  color="colorTheme.paymentReviewPlusAmount"
                  fontStyle="normal"
                  style={styles.ReviewPayText}
                  textTransform="uppercase"
                >
                  {t("repaymentPayment")}
                </Text>
              </HStack>
            </View>

            <View style={{ width: "70%" }}>
              <View style={styles.innerPlusParentView1}>
                <View style={styles.reviewPlusChildView}>
                  <Text
                    color="colorTheme.paymentTypeNextText"
                    mt={2.5}
                    fontWeight="700"
                    fontFamily="fontBrand.reviewPlusNext"
                    fontStyle="normal"
                    style={styles.ReviewPayText}
                    alignSelf="flex-end"
                  >
                    {t("NextPaymentAmt")}
                  </Text>
                </View>

                <View style={styles.reviewPlusDataView}>
                  <Text
                    color="colorTheme.paymentTypeNextText"
                    fontWeight="700"
                    mt={2.5}
                    fontFamily="fontBrand.reviewPlusNextAmount"
                    fontStyle="normal"
                    alignSelf="flex-end"
                    style={styles.ReviewBalanceAmt}
                    textAlign="right"
                    marginBottom={2}
                  >
                    $
                    {thousandFormatter(
                      paymentReducer.paymentdetails.totalCurrentAmountDue.toFixed(
                        2,
                      ),
                    )}
                  </Text>
                </View>
              </View>

              <View style={styles.innerPlusParentView1}>
                <View style={styles.reviewPlusChildView}>
                  <Text
                    color="colorTheme.paymentReviewBoxBorder"
                    fontWeight="600"
                    fontFamily="fontBrand.reviewAdditionalAmt"
                    fontStyle="normal"
                    style={styles.ReviewPayText}
                    alignSelf="flex-end"
                  >
                    {t("AdditionalAmt")}
                  </Text>
                </View>

                <View style={styles.reviewPlusDataViewAdditional}>
                  <Text
                    color="colorTheme.paymentReviewBoxBorder"
                    fontSize={22}
                    fontWeight="700"
                  >
                    +
                  </Text>
                  <Box
                    borderColor="colorTheme.paymentReviewBoxBorder"
                    borderWidth={0.5}
                  >
                    <Text
                      my={1}
                      mx={1}
                      color="colorTheme.paymentReviewBoxBorder"
                      fontWeight="700"
                      fontFamily="fontBrand.reviewPlusBold"
                      fontStyle="normal"
                      style={styles.ReviewBalanceAmt}
                    >
                      $
                      {thousandFormatter(
                        parseFloat(paymentReducer.additionalAmount).toFixed(2),
                      )}
                    </Text>
                  </Box>
                </View>
              </View>

              <DividerComponent />

              <View style={styles.innerPlusParentView1}>
                <View style={styles.reviewPlusChildView}>
                  <Text
                    color="colorTheme.paymentTypeNextExpandTextReview"
                    fontWeight="700"
                    fontFamily="fontBrand.totalPay"
                    fontStyle="normal"
                    alignSelf="flex-end"
                    style={styles.ReviewBalanceAmt}
                  >
                    {t("TotalAmountBoost")}
                  </Text>
                </View>
                <View style={styles.reviewPlusDataView}>
                  <Text
                    color="colorTheme.paymentTypeTotalAmt"
                    fontWeight="700"
                    fontFamily="fontBrand.reviewPlusBold"
                    fontStyle="normal"
                    style={styles.ReviewPayOffAmt}
                  >
                    $
                    {thousandFormatter(
                      paymentReducer.totalPaymentAmount.toFixed(2),
                    )}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={{ alignItems: "center", justifyContent: "center" }}>
      <View style={styles.mainBody}>
        <>
          <PaymentTitle
            displayText="paymentReviewTitle"
            isInActive={false}
            titleIndex={4}
          />
          <Text
            mx={1}
            fontWeight="400"
            fontStyle="normal"
            fontFamily="fontBrand.ReviewPaymentTitle"
            color="colorTheme.paymentChargeOffReviewSubTitle"
            style={styles.reviewSubtitle}
          >
            {t("ReviewPayment")}
          </Text>
          {renderPaymentMethodRow()}
          {renderPaymentDateRow()}
          {reviewPlusComponentStatus
            ? renderPlusSection()
            : renderPayOffSection()}

          <ContinueAndCancelLayout
            isContinueDisabled={false}
            activeBtnName="SUBMIT PAYMENT"
            onPressContinue={
              reviewPlusComponentStatus
                ? handleSubmitPaymentPlus
                : handleSubmitPaymentPayOffLoan
            }
            onPressCancel={
              reviewPlusComponentStatus
                ? () => handleReviewCancel(true)
                : handleResetPayment
            }
          />
        </>
      </View>
    </View>
  );
};

export default ReviewAuthorization;
