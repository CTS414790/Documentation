import {
  ACHMinAmountProps,
  ACHPaymentProps,
  ACSReviewState,
  DebitAmountProps,
  Payment,
  PaymentItem,
} from "../Utils/Payment_Types";
import { useDispatch, useSelector } from "react-redux";
import * as PaymentServices from "../../../services/PaymentServices";
import {
  PAYMENT_DETAILS,
  POST_PAYMENT_DETAILS_RESPONSE,
} from "../../../store/actions/payment/types";
import moment from "moment";
import { processPayments } from "../Utils/Payment_Utils";
import { useTranslation } from "react-i18next";
import { DynamicAlert } from "../../../components/Alert";

export const usePaymentSubmission = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const { tokenReducer, paymentReducer, homeReducer } = useSelector(
    (state: any) => state,
  );

  const isDelinquency =
    homeReducer.storedHomeData.accountHeader.customerLoanStatusData.delinquency;
  const isChargeOff =
    homeReducer.storedHomeData.accountHeader.customerLoanStatusData.chargeOff;

  const processSingleViewPayments = (): PaymentItem[] => {
    return paymentReducer.paymentdetails.outstandingPayments
      .filter(
        (item: PaymentItem): item is PaymentItem & { balanceAmount: number } =>
          !!item.balanceAmount && item.balanceAmount > 0,
      )
      .map(({ applNo, balanceAmount, rebateAmount }) => ({
        applNo,
        paymentDate: moment(paymentReducer.transactionDate).format(
          "YYYY-MM-DD",
        ),
        paymentAmount: (balanceAmount - (rebateAmount || 0)).toFixed(2), // Added toFixed(2) for consistency
      }));
  };

  const processMultiViewPayments = (
    filteredPayments: Payment[],
  ): PaymentItem[] => {
    const { paymentReducer } = useSelector((state: any) => state);

    return processPayments(
      paymentReducer.multiSplitTransactionAmount.filter(
        (item: Payment) => Number(item.amount) > 0,
      ),
      filteredPayments,
    );
  };

  const executeACHPayment = async (
    PaymentTypeCode: string,
    outstandingPayments: PaymentItem[],
    state: ACSReviewState,
  ) => {
    if (!PaymentTypeCode) {
      throw new Error("Payment type code could not be determined");
    }

    const paymentData = await PaymentServices.postACHPayment(
      tokenReducer.token,
      "A",
      PaymentTypeCode,
      outstandingPayments,
      state.routingNumber,
      state.apiAccountNumber,
      "C",
      state.checkVal,
    );

    return paymentData;
  };

  const submitMinimumACHPayment = async ({
    state,
    paymentTypeToParent,
    reviewDebitToParentThanks,
  }: ACHMinAmountProps) => {
    let transactionAmount,
      outstandingPayments: PaymentItem[] = [];
    paymentTypeToParent("ACH");

    if (isDelinquency) {
      transactionAmount =
        paymentReducer.missedPaymentDetails[0].balanceAmount.toFixed(2);

      const paymentData = await PaymentServices.postPayment(
        tokenReducer.token,
        "A",
        "R",
        paymentReducer.transactionDate,
        homeReducer.storedHomeData.accountHeader.applNo,
        transactionAmount,
        state.routingNumber,
        state.apiAccountNumber,
        "C",
        state.checkVal,
      );

      if (paymentData.data.postedPayments === null) {
        dispatch({
          type: PAYMENT_DETAILS,
          payload: { storedPaymentData: undefined },
        });
      } else if (paymentData.data) {
        dispatch({
          type: POST_PAYMENT_DETAILS_RESPONSE,
          payload: { postPaymentDetails: paymentData.data },
        });
        reviewDebitToParentThanks(true);
      }
    } else if (isChargeOff) {
      const filteredPayments = paymentReducer.multiTransactionAmount
        .filter((item: PaymentItem) => Number(item.amount) > 0)
        .map(({ applNo, amount }, index: number) => ({
          applNo,
          paymentDate: paymentReducer.transactionDate,
          paymentAmount: parseFloat(amount.toString()).toFixed(2),
        }));

      outstandingPayments = paymentReducer.multiSplitTransactionAmount
        .filter((item: PaymentItem) => Number(item.amount) > 0)
        .map((item) => ({
          applNo: item.applNo,
          paymentAmount: parseFloat(item.amount.toString()).toFixed(2),
          paymentDate: moment(filteredPayments[0].paymentDate).format(
            "YYYY-MM-DD",
          ),
        }));

      try {
        const paymentData = await PaymentServices.postACHPayment(
          tokenReducer.token,
          "A",
          "R",
          outstandingPayments,
          state.routingNumber,
          state.apiAccountNumber,
          "C",
          state.checkVal,
        );

        if (paymentData.data.postedPayments === null) {
          dispatch({
            type: PAYMENT_DETAILS,
            payload: { storedPaymentData: undefined },
          });
        } else if (paymentData.data) {
          dispatch({
            type: POST_PAYMENT_DETAILS_RESPONSE,
            payload: { postPaymentDetails: paymentData.data },
          });
          reviewDebitToParentThanks(true);
        }
      } catch (error) {
        console.error("submitMinimumACHPayment failed:", error);
        throw error;
      }
    }
  };

  const submitACHPayment = async ({
    state,
    viewType,
    paymentTypeToParent,
    achMultiReviewToThanks,
    reviewDebitToParentThanks,
  }: ACHPaymentProps) => {
    let outstandingPayments: PaymentItem[] = [];
    let PaymentTypeCode: string = "";
    paymentTypeToParent("ACH");

    const pmtApplNo =
      paymentReducer.missedPaymentDetails.length === 1
        ? paymentReducer.missedPaymentDetails[0].applNo
        : paymentReducer.missedPaymentDetails.length >= 2
          ? paymentReducer.missedPaymentDetails[1].applNo
          : null;

    // Process payment logic
    if (isDelinquency) {
      if (viewType === "multiView") {
        outstandingPayments = [
          {
            applNo: paymentReducer.missedPaymentDetails[0].applNo,
            paymentDate: moment(
              paymentReducer.multiViewTransactionDate[0].date,
              "MM/DD/YYYY",
            ).format("YYYY-MM-DD"),
            paymentAmount:
              paymentReducer.missedPaymentDetails[0].balanceAmount.toFixed(2),
          },
          {
            applNo: pmtApplNo!,
            paymentDate: moment(
              paymentReducer.multiViewTransactionDate[1].date,
              "MM/DD/YYYY",
            ).format("YYYY-MM-DD"),
            paymentAmount:
              paymentReducer.missedPaymentDetails[1].balanceAmount.toFixed(2),
          },
        ];
        PaymentTypeCode = "R";
      } else if (viewType === "singleView") {
        outstandingPayments = processSingleViewPayments();
        PaymentTypeCode = "F";
      }
    } else if (isChargeOff) {
      if (viewType === "multiView") {
        const filteredPayments = paymentReducer.multiTransactionAmount
          .filter((item: PaymentItem) => Number(item.amount) > 0)
          .map(({ applNo, amount }, index) => ({
            applNo,
            paymentDate: paymentReducer.multiViewTransactionDate[index].date,
            paymentAmount: parseFloat(amount.toString()).toFixed(2),
          }));

        if (filteredPayments.length === 3 || filteredPayments.length === 2) {
          outstandingPayments = processMultiViewPayments(filteredPayments);
          PaymentTypeCode = "R";
        }
      } else if (viewType === "singleView") {
        outstandingPayments = processSingleViewPayments();
        PaymentTypeCode = "F";
      }
    }

    // Execute and handle payment
    try {
      const paymentData = await executeACHPayment(
        PaymentTypeCode,
        outstandingPayments,
        state,
      );

      if (paymentData.data.postedPayments === null) {
        dispatch({
          type: PAYMENT_DETAILS,
          payload: { storedPaymentData: undefined },
        });
      } else if (paymentData.data) {
        dispatch({
          type: POST_PAYMENT_DETAILS_RESPONSE,
          payload: { postPaymentDetails: paymentData.data },
        });
        viewType === "multiView"
          ? achMultiReviewToThanks(true)
          : reviewDebitToParentThanks(true);
      }
    } catch (error) {
      console.error("Payment processing failed:", error);
      throw error;
    }
  };

  const submitDebitCardPayment = async ({
    paymentTypeToParent,
    reviewDebitToParentThanks,
    paymentFlag,
  }: DebitAmountProps) => {
    let debitDate,
      paymentType,
      outstandingPayments: PaymentItem[] = [];

    paymentTypeToParent("DEBIT");

    // Calculate debit date based on month
    if (paymentReducer.debitDetails.debitExpMon === "02") {
      debitDate = `${paymentReducer.debitDetails.debitExpYr}-${paymentReducer.debitDetails.debitExpMon}-28T00:00:00.000Z`;
    } else if (
      ["04", "06", "09", "11"].includes(paymentReducer.debitDetails.debitExpMon)
    ) {
      debitDate = `${paymentReducer.debitDetails.debitExpYr}-${paymentReducer.debitDetails.debitExpMon}-30T00:00:00.000Z`;
    } else {
      debitDate = `${paymentReducer.debitDetails.debitExpYr}-${paymentReducer.debitDetails.debitExpMon}-31T00:00:00.000Z`;
    }

    if (isDelinquency) {
      if (paymentFlag === "minimumAmount") {
        paymentType = "R";
        outstandingPayments = [
          {
            applNo: homeReducer.storedHomeData.accountHeader.applNo,
            paymentDate: paymentReducer.transactionDate,
            paymentAmount:
              paymentReducer.missedPaymentDetails[0].balanceAmount.toFixed(2),
          },
        ];
      } else if (paymentFlag === "payInFullAmount") {
        paymentType = "F";
        outstandingPayments = paymentReducer.paymentdetails.outstandingPayments
          .filter((item: PaymentItem) => item.balanceAmount > 0)
          .map(({ applNo, balanceAmount, rebateAmount }) => ({
            applNo,
            paymentDate: paymentReducer.transactionDate,
            paymentAmount: (balanceAmount - (rebateAmount || 0)).toFixed(2),
          }));
      }
    } else if (isChargeOff) {
      if (paymentFlag === "minimumAmount") {
        paymentType = "R";
        outstandingPayments = paymentReducer.multiTransactionAmount.map(
          ({ applNo, amount }: PaymentItem) => ({
            applNo,
            paymentDate: paymentReducer.transactionDate,
            paymentAmount: amount,
          }),
        );
      } else if (paymentFlag === "payInFullAmount") {
        paymentType = "F";
        outstandingPayments = paymentReducer.paymentdetails.outstandingPayments
          .filter((item: PaymentItem) => item.balanceAmount > 0)
          .map(({ applNo, balanceAmount }) => ({
            applNo,
            paymentDate: paymentReducer.transactionDate,
            paymentAmount: balanceAmount.toFixed(2),
          }));
      }
    }

    try {
      const postDebitPaymentResp = await PaymentServices.postPaymentDebitAPI(
        tokenReducer.token,
        "D",
        paymentType,
        outstandingPayments,
        paymentReducer.debitDetails,
        debitDate,
      );

      if (postDebitPaymentResp.data.postedPayments === null) {
        dispatch({
          type: PAYMENT_DETAILS,
          payload: { storedPaymentData: undefined },
        });
      } else if (postDebitPaymentResp.data) {
        if (
          postDebitPaymentResp.data.statusValue >= 200 &&
          postDebitPaymentResp.data.statusValue <= 461
        ) {
          DynamicAlert("", t("debitDeclineError"));
        } else {
          dispatch({
            type: POST_PAYMENT_DETAILS_RESPONSE,
            payload: { postPaymentDetails: postDebitPaymentResp.data },
          });
          reviewDebitToParentThanks(true);
        }
      }
    } catch (error) {
      console.error("debitCardAmountPay postPaymentDebitAPI failed: ", error);
      throw error;
    }
  };

  return {
    submitMinimumACHPayment,
    submitACHPayment,
    submitDebitCardPayment,
  };
};
