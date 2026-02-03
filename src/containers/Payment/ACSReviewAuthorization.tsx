import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Button, Modal, Text, View } from "native-base";
import { Dimensions, TouchableOpacity } from "react-native";
import { useSelector } from "react-redux";
import Moment from "moment";
import { maskedAccountNumberValidator } from "../../utils/validator";
import styles from "../styles/ACSReviewAuthorizationStyles";
import {
  stayInformColor,
  stayInformTextColor,
} from "../../theme/BackgroundColor";
import {
  ACSReviewAuthorizationProps,
  ACSReviewState,
} from "./Utils/Payment_Types";
import { thousandFormatterMethod } from "./Utils/Payment_Utils";
import DebitMinimumPaymentSection from "./Components/DebitMinimumPaymentSection";
import ACHMinimumPaymentSection from "./Components/ACHMinimumPaymentSection";
import ACHMultiPaymentSection from "./Components/ACHMultiPaymentSection";
import { IS_FAST_FUND, IS_HELP_FULL } from "../../utils/AppUtils";
import PaymentTitle from "./Components/PaymentTitle";
import ReviewAuthorizationHeader from "./Components/ReviewAuthorizationHeader";
import ReviewAuthorizationPayoff from "./Components/ReviewAuthorizationPayoff";
import ReviewAuthorizationFooter from "./Components/ReviewAuthorizationFooter";
import { usePaymentHandler } from "./CustomHooks/usePaymentHandler";
import { usePaymentSubmission } from "./CustomHooks/usePaymentSubmission";

const { width } = Dimensions.get("window");

const ACSReviewAuthorization: React.FC<ACSReviewAuthorizationProps> = ({
  isDeliquency,
  reviewDebitToParentThanks,
  achMultiReviewToThanks,
  paymentTypeToParent,
}) => {
  const { t } = useTranslation();
  const { paymentReducer } = useSelector((state: any) => state);
  const { submitMinimumACHPayment, submitACHPayment, submitDebitCardPayment } =
    usePaymentSubmission();
  const [state, setState] = useState<ACSReviewState>({
    showDebitcardModal: false,
    showACHModal: false,
    checkVal: false,
    accountNumber: "",
    routingNumber: "",
    apiAccountNumber: "",
    maskedDebitNumber: "",
    debitPaymentAmount: 0,
  });
  const { handleReviewCacelBtn, paymentGlobalState } = usePaymentHandler();

  const {
    debitMinReviewView,
    debitPayReviewView,
    achMinReviewView,
    achMinMultiReviewView,
    achPayOffReviewView,
  } = paymentGlobalState;

  const isDebitPayment = debitMinReviewView || debitPayReviewView;

  useEffect(() => {
    const initializeComponent = async () => {
      let debitPaymentAmount: number[] = [];
      if (
        paymentReducer.multiTransactionAmount != null ||
        paymentReducer.multiTransactionAmount != ""
      ) {
        paymentReducer.multiTransactionAmount.forEach((item) =>
          debitPaymentAmount.push(parseFloat(item.amount))
        );
        const val = debitPaymentAmount.reduce((sum, item) => sum + item, 0);
        setState((prev) => ({ ...prev, debitPaymentAmount: val }));
      }

      if (paymentReducer.debitDetails.debitCardNo) {
        const debitNumber = await maskedAccountNumberValidator(
          paymentReducer.debitDetails.debitCardNo
        );
        setState((prev) => ({ ...prev, maskedDebitNumber: debitNumber }));
      }

      if (paymentReducer.userAddedAccountDetails !== "") {
        setState((prev) => ({
          ...prev,
          routingNumber: paymentReducer.userAddedAccountDetails.routingNumber,
          apiAccountNumber:
            paymentReducer.userAddedAccountDetails.achAccountNumber,
          accountNumber: maskedAccountNumberValidator(
            paymentReducer.userAddedAccountDetails.achAccountNumber
          ),
        }));
      }
    };

    initializeComponent();
  }, []);

  const updateState = (updates: Partial<ACSReviewState>) => {
    setState((prev) => ({ ...prev, ...updates }));
  };

  const onCheckBoxClick = (chkVal: boolean) => {
    if (isDebitPayment) {
      setState((prev) => ({
        ...prev,
        showDebitcardModal: chkVal,
        checkVal: chkVal,
      }));
    } else {
      setState((prev) => ({ ...prev, showACHModal: chkVal, checkVal: chkVal }));
    }
  };

  const onCancel = () => {
    //reviewDebitToParentCancel
    handleReviewCacelBtn();
  };

  const onContinue = () => {
    //For Debit Min
    if (isDebitPayment) {
      submitDebitCardPayment({
        paymentFlag: debitMinReviewView ? "minimumAmount" : "payInFullAmount",
        paymentTypeToParent,
        reviewDebitToParentThanks,
      });

      return;
    }

    if (achMinReviewView) {
      //ACH Min Pay
      submitMinimumACHPayment({
        state,
        paymentTypeToParent,
        reviewDebitToParentThanks,
      });

      return;
    }

    //ACH MultiView
    submitACHPayment({
      viewType: achPayOffReviewView ? "singleView" : "multiView",
      state,
      paymentTypeToParent,
      achMultiReviewToThanks,
      reviewDebitToParentThanks,
    });
  };

  const ACHPaymentModalContent = () => {
    return (
      <View>
        <Text
          fontSize={25}
          color="colorTheme.paymentChargeOffMultiReviewAuth"
          fontWeight="700"
          fontFamily="fontBrand.totalPaymentData"
          fontStyle="normal"
          my={2}
        >
          {t("Authorization")}
        </Text>
        <Text
          mt={1}
          fontSize={15}
          color="colorTheme.paymentChargeOffMultiReviewAuth"
          fontWeight="100"
          fontFamily="fontBrand.reviewAuthAgreeTextForAch"
          fontStyle="normal"
          textAlign="justify"
        >
          {t("AuthAgreeTextForAch")}
        </Text>
        <Text
          mt={5}
          fontSize={15}
          color="colorTheme.paymentChargeOffMultiReviewAuth"
          fontWeight="100"
          fontFamily="fontBrand.reviewAuthAgreeTextForAch"
          fontStyle="normal"
          textAlign="justify"
        >
          {t("AuthAgreeTextForAch1")}
        </Text>
      </View>
    );
  };

  const DebitPaymentModalContent = () => {
    return (
      <View>
        <Text
          fontSize={25}
          color={
            IS_FAST_FUND || IS_HELP_FULL
              ? "colorTheme.white"
              : "colorTheme.black"
          }
          fontWeight="700"
          fontFamily="fontBrand.totalPaymentData"
          fontStyle="normal"
          my={2}
        >
          {t("Authorization")}
        </Text>
        <Text
          fontSize={15}
          color={
            IS_FAST_FUND || IS_HELP_FULL
              ? "colorTheme.white"
              : "colorTheme.black"
          }
          fontWeight="100"
          fontFamily="fontBrand.reviewAuthAgreeTextForAch"
          fontStyle="normal"
          textAlign="justify"
        >
          {t("AuthAgreeText")}$
          {isDeliquency
            ? debitMinReviewView
              ? thousandFormatterMethod(
                  paymentReducer.missedPaymentDetails[0].balanceAmount.toFixed(
                    2
                  )
                )
              : thousandFormatterMethod(
                  (
                    paymentReducer.paymentdetails.totalBalanceAmount -
                    paymentReducer.paymentdetails.totalRebateAmount
                  ).toFixed(2)
                )
            : null}
          {!isDeliquency
            ? debitMinReviewView && state.debitPaymentAmount != 0
              ? thousandFormatterMethod(
                  parseFloat(state.debitPaymentAmount.toString()).toFixed(2)
                )
              : thousandFormatterMethod(
                  (
                    paymentReducer.paymentdetails.totalBalanceAmount -
                    paymentReducer.paymentdetails.totalRebateAmount
                  ).toFixed(2)
                )
            : null}{" "}
          on {Moment(paymentReducer.transactionDate).format("MM/DD/YYYY")}
          {t("AuthAgreeText1")} {t("AuthAgreeText2")}
        </Text>
        <Text
          mt={5}
          fontSize={15}
          color={
            IS_FAST_FUND || IS_HELP_FULL
              ? "colorTheme.white"
              : "colorTheme.black"
          }
          fontWeight="100"
          fontFamily="fontBrand.reviewAuthAgreeTextForAch"
          fontStyle="normal"
          textAlign="justify"
        >
          {t("AuthAgreeText3")}
        </Text>
        <Text
          mt={5}
          fontSize={15}
          color={
            IS_FAST_FUND || IS_HELP_FULL
              ? "colorTheme.white"
              : "colorTheme.black"
          }
          fontWeight="100"
          fontFamily="fontBrand.reviewAuthAgreeTextForAch"
          fontStyle="normal"
          textAlign="justify"
        >
          {t("AuthAgreeText4")}
        </Text>
      </View>
    );
  };

  const ACHPaymentAuthorizationFooter: React.FC = () => (
    <Modal
      isOpen={state.showACHModal || state.showDebitcardModal}
      onClose={() => {
        setState((prev) => ({
          ...prev,
          showACHModal: false,
          showDebitcardModal: false,
        }));
      }}
    >
      <Modal.Content
        borderWidth={0}
        borderRadius={0}
        height={width * 1.3}
        width={width}
        backgroundColor="colorTheme.paymentChargeOffModalBacground"
      >
        <Modal.Body mx={3}>
          {isDebitPayment ? (
            <DebitPaymentModalContent />
          ) : (
            <ACHPaymentModalContent />
          )}
        </Modal.Body>
        <Modal.Footer backgroundColor="colorTheme.paymentChargeOffModalBacground">
          <Button.Group
            mx={3}
            space={2}
            style={{ alignItems: "center", justifyContent: "center" }}
          >
            <View
              flexDirection="row"
              alignItems="center"
              justifyContent="center"
            >
              <Button
                variant="link"
                colorScheme="colorTheme.modalCancel"
                onPress={() => {
                  setState((prev) => ({
                    ...prev,
                    showACHModal: false,
                    showDebitcardModal: false,
                    checkVal: false,
                  }));
                }}
              >
                <Text
                  fontSize={15}
                  color="colorTheme.modalCancel"
                  fontWeight="700"
                  fontFamily="fontBrand.reviewCancel"
                  fontStyle="normal"
                  textDecorationLine="underline"
                  textDecorationColor="colorTheme.modalCancel"
                >
                  {t("Cancel")}
                </Text>
              </Button>
              <TouchableOpacity
                onPress={() => {
                  setState((prev) => ({
                    ...prev,
                    showACHModal: false,
                    showDebitcardModal: false,
                    checkVal: true,
                  }));
                }}
              >
                <View
                  backgroundColor={stayInformColor}
                  style={{
                    height: 30,
                    width: 100,
                    right: 5,
                    paddingLeft: 10,
                    paddingRight: 10,
                    alignSelf: "center",
                    justifyContent: "center",
                    borderRadius: IS_FAST_FUND ? 0 : 25,
                  }}
                >
                  <Text
                    color={stayInformTextColor}
                    textTransform={"uppercase"}
                    textAlign={"center"}
                    fontSize={14}
                    fontWeight="700"
                  >
                    AGREE
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </Button.Group>
        </Modal.Footer>
      </Modal.Content>
    </Modal>
  );

  const AccordionComponent = () => {
    const renderDebitPaymentSection = () => (
      <>
        {debitMinReviewView && (
          <DebitMinimumPaymentSection isDeliquency={isDeliquency} />
        )}
        {debitPayReviewView && (
          <ReviewAuthorizationPayoff isDebitPayment={isDebitPayment} />
        )}
      </>
    );

    const renderACHPaymentSection = () => (
      <>
        {achMinReviewView ? (
          <ACHMinimumPaymentSection isDeliquency={isDeliquency} />
        ) : achMinMultiReviewView ? (
          <ACHMultiPaymentSection isDelinquency={isDeliquency} />
        ) : achPayOffReviewView ? (
          <ReviewAuthorizationPayoff isDebitPayment={isDebitPayment} />
        ) : null}
      </>
    );
    return (
      <>
        {isDebitPayment
          ? renderDebitPaymentSection()
          : renderACHPaymentSection()}
      </>
    );
  };

  return (
    <View style={{ alignItems: "center", justifyContent: "center" }}>
      <View style={styles.mainBody}>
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
        <ReviewAuthorizationHeader
          state={state}
          updateState={updateState}
          isDebitPayment={isDebitPayment}
        />
        {AccordionComponent()}

        <ReviewAuthorizationFooter
          state={state}
          isDebitPayment={isDebitPayment}
          onPressCancel={onCancel}
          onPressContinue={onContinue}
          onCheckBoxClick={onCheckBoxClick}
        />
        <ACHPaymentAuthorizationFooter />
      </View>
    </View>
  );
};

export default ACSReviewAuthorization;
