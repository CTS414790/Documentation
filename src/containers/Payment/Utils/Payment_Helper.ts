import { PaymentState } from "./Payment_Types";

export const resetDebitFlow = (): Partial<PaymentState> => ({
  amountDropDownStatus: false,
  amountMinDebitView: false,
  debitMinSummaryView: false,
  debitPayOffSummaryView: false,
  debitDateView: false,
  inactivePaymentAmount: true,
  amountPayOffDebitView: false,
  paymentMethodDebitSummary: false,
  achPayOffSummaryView: false,
});

export const resetACHFlow = (): Partial<PaymentState> => ({
  amountDropDownStatus: false,
  amountMinDebitView: false,
  debitMinSummaryView: false,
  debitPayOffSummaryView: false,
  debitDateView: false,
  inactivePaymentAmount: true,
  amountPayOffDebitView: false,
  paymentMethodDebitSummary: false,
  paymentMethodACHSummary: false,
  achAmountDropDownStatus: false,
  achMultiView: false,
  achDateView: false,
  achMinMultiSummaryView: false,
  achMinSummaryView: false,
  achMultiMinView: false,
  amountMinACHView: false,
  amountPayOffACHView: false,
  achPayOffSummaryView: false,
});

export const resetAmountInActive = (): Partial<PaymentState> => ({
  amountDropDownStatus: false,
  amountMinDebitView: false,
  amountPayOffDebitView: false,
  methodInitialView: true,
  paymentMethodDebitSummary: false,
  amountMinACHView: false,
  paymentMethodACHSummary: false,
  amountPayOffACHView: false,
  achMultiMinView: false,
  inactivePaymentAmount: true,
  methodSelect: true,
});

export const resetMinAmount = (): Partial<PaymentState> => ({
  amountDropDownStatus: false,
  amountMinDebitView: false,
  methodInitialView: false,
  debitDateView: true,
  achDateView: false,
  debitDateType: "minimum",
  debitMinSummaryView: true,
});

export const resetMinAchAmount = (): Partial<PaymentState> => ({
  amountDropDownStatus: false,
  achAmountDropDownStatus: false,
  amountMinDebitView: false,
  amountMinACHView: false,
  methodInitialView: false,
  debitDateView: false,
  achDateView: true,
  achDateType: "minimum",
  achMinSummaryView: true,
  achPayOffDateDesStaus: false,
  achMinDateDesStaus: true,
});
export const resetMinAchMultipleAmount = (): Partial<PaymentState> => ({
  amountDropDownStatus: false,
  achAmountDropDownStatus: false,
  amountMinDebitView: false,
  amountMinACHView: false,
  methodInitialView: false,
  debitDateView: false,
  achDateView: true,
  achDateType: "minimum",
  achMinSummaryView: false,
  achMinMultiSummaryView: true,
  achMultiView: true,
  achPayOffDateDesStaus: false,
  achMinDateDesStaus: true,
});

export const resetDebitMinSummary = (): Partial<PaymentState> => ({
  amountMinDebitView: true,
  debitMinSummaryView: false,
  debitDateView: false,
});

export const resetMinACHSummary = (): Partial<PaymentState> => ({
  amountMinACHView: true,
  achDateView: false,
  achMinSummaryView: false,
});
export const resetMinACHMultiSummary = (): Partial<PaymentState> => ({
  achMultiView: false,
  achMinMultiSummaryView: false,
  achMultiMinView: true,
  achDateView: false,
  amountMinACHView: true,
});

export const resetCloseMultiViewStatus = (
  data: boolean
): Partial<PaymentState> => ({
  achMultiView: data,
  achMinSummaryView: false,
  achMultiMinView: false,
});

export const resetMultiViewStatus = (data: boolean): Partial<PaymentState> => ({
  achMultiView: data,
  achMinSummaryView: false,
  achMultiMinView: true,
});

export const resetPayOffAmountSummary = (): Partial<PaymentState> => ({
  amountDropDownStatus: false,
  amountPayOffDebitView: false,
  methodInitialView: false,
  debitDateView: true,
  debitDateType: "payOff",
  debitPayOffSummaryView: true,
});

export const resetPayoffACHAmountSummay = (): Partial<PaymentState> => ({
  achDateView: true,
  achDateType: "payoff",
  amountPayOffACHView: false,
  amountDropDownStatus: false,
  amountPayOffDebitView: false,
  methodInitialView: false,
  debitDateView: false,
  debitDateType: "payOff",
  debitPayOffSummaryView: true,
  achPayOffSummaryView: true,
  achPayOffDateDesStaus: true,
  achMinDateDesStaus: false,
});

export const resetPayoffDebitSummary = (): Partial<PaymentState> => ({
  amountMinDebitView: false,
  debitMinSummaryView: false,
  debitPayOffSummaryView: false,
  debitDateView: false,
  amountPayOffDebitView: true,
  achDateView: false,
});

export const resetMinACHToActiveDropDown = (): Partial<PaymentState> => ({
  amountMinACHView: false,
  achAmountDropDownStatus: true,
  achMultiMinView: false,
});

export const resetMinDebitToActiveDropDown = (): Partial<PaymentState> => ({
  amountDropDownStatus: true,
  amountMinDebitView: false,
});

export const resetPayoffDebitAmount = (
  data: boolean
): Partial<PaymentState> => ({
  amountPayOffDebitView: data,
  amountDropDownStatus: false,
  amountPayOffACHView: false,
  payOffContinueBtn: true,
});

export const resetPayoffACHDebitAmount = (
  data: boolean
): Partial<PaymentState> => ({
  amountPayOffDebitView: false,
  amountPayOffACHView: data,
  achAmountDropDownStatus: false,
  payOffContinueBtn: false,
});

export const resetMinACHMultiAmountSummary = (): Partial<PaymentState> => ({
  amountDropDownStatus: false,
  achAmountDropDownStatus: false,
  amountMinDebitView: false,
  amountMinACHView: false,
  methodInitialView: false,
  debitDateView: false,
  achDateView: true,
  achDateType: "minimum",
  achMinSummaryView: false,
  achMinMultiSummaryView: true,
  achMultiView: true,
  achPayOffDateDesStaus: false,
  achMinDateDesStaus: true,
});

export const resetAllPaymentFlows = (): Partial<PaymentState> => ({
  amountDropDownStatus: false,
  amountMinDebitView: false,
  methodInitialView: false,
  debitDateView: false,
  amountPayOffDebitView: false,
  debitMinReviewView: false,
  debitPayReviewView: false,
  debitDateType: "",
  debitMinSummaryView: false,
  paymentMethodDebitSummary: false,
  debitPayOffSummaryView: false,
  inactivePaymentAmount: false,
  paymentMethodACHSummary: false,
  achAmountDropDownStatus: false,
  amountMinACHView: false,
  achMinSummaryView: false,
  achDateView: false,
  achDateType: "",
  achMinReviewView: false,
  achPayReviewView: false,
  amountPayOffACHView: false,
  achPayOffReviewView: false,
  payOffContinueBtn: false,
  achMultiView: false,
  achMinMultiSummaryView: false,
  achMinMultiReviewView: false,
  multiThanksView: false,
  achMultiMinView: false,
  achPayOffSummaryView: false,
  achPayOffDateDesStaus: false,
  achMinDateDesStaus: false,
  achOtherThirdMultiAmount: "",
  reviewDateEditStatus: false,
  reviewMethodEditStatus: false,
});

export const resetPayoffToActiveDropDownForDebit =
  (): Partial<PaymentState> => ({
    amountPayOffACHView: false,
    amountPayOffDebitView: false,
    achAmountDropDownStatus: false,
    amountDropDownStatus: true,
  });

export const resetPayoffToActiveDropDownForNotDebit =
  (): Partial<PaymentState> => ({
    amountPayOffACHView: false,
    amountPayOffDebitView: false,
    achAmountDropDownStatus: true,
    AmountDropDownStatus: false,
  });

export const resetPaymentDate = (data: boolean): Partial<PaymentState> => ({
  paymentDateStatusCallback: data,
});
export const resetPaymentAndDate = (data: boolean): Partial<PaymentState> => ({
  paymentDateStatusPlusCallback: data,
  paymentDateStatusCallback: true,
  paymentDateStatusPayOffCallBack: false,
});
export const resetPaymentPayOffDate = (
  data: boolean
): Partial<PaymentState> => ({
  paymentDateStatusPayOffCallBack: data,
  paymentDateStatusPlusCallback: false,
  paymentDateStatusCallback: true,
});
export const resetPlusSummary = (): Partial<PaymentState> => ({
  paymentDateStatusCallback: false,
  paymentPlusTypeStatus: true,
  paymentTypeStatus: true,
});
export const resetNextSummary = (): Partial<PaymentState> => ({
  paymentDateStatusCallback: false,
  paymentNextTypeStatus: true,
  paymentTypeStatus: true,
  paymentPlusTypeStatus: false,
});

export const resetDebitMinReviewStatus = (): Partial<PaymentState> => ({
  debitMinReviewView: true,
  debitPayReviewView: false,
  reviewComponentStatus: true,
  achMinReviewView: false,
  achPayReviewView: false,
});
export const resetDebitPayReviewStatus = (): Partial<PaymentState> => ({
  debitPayReviewView: true,
  debitMinReviewView: false,
  reviewComponentStatus: true,
});
export const resetACHMinReviewStatus = (): Partial<PaymentState> => ({
  achMinReviewView: true,
  achPayReviewView: false,
  debitMinReviewView: false,
  debitPayReviewView: false,
  reviewComponentStatus: true,
  achPayOffReviewView: false,
  achMinMultiReviewView: false,
});
export const resetACHMinMultiReviewStatus = (): Partial<PaymentState> => ({
  achMinReviewView: false,
  achMinMultiReviewView: true,
  achPayReviewView: false,
  debitMinReviewView: false,
  debitPayReviewView: false,
  reviewComponentStatus: true,
  achPayOffReviewView: false,
  thirdDateStatus: false,
});
export const resetACHPayoffReviewStatus = (): Partial<PaymentState> => ({
  achMinReviewView: false,
  achPayOffReviewView: true,
  achPayReviewView: false,
  debitMinReviewView: false,
  debitPayReviewView: false,
  reviewComponentStatus: true,
});

export const resetDateCancel = (): Partial<PaymentState> => ({
  debitDateView: false,
  debitMinSummaryView: false,
  paymentMethodDebitSummary: false,
  debitPayOffSummaryView: false,
  inactivePaymentAmount: true,
  amountMinACHView: false,
  paymentMethodACHSummary: false,
  amountPayOffACHView: false,
  achDateView: false,
  achMinSummaryView: false,
  achMinMultiSummaryView: false,
  achMultiMinView: false,
  achMultiView: false,
  achPayOffSummaryView: false,
  methodSelect: true,
});

export const resetPaymentCallBack = (): Partial<PaymentState> => ({
  paymentTypeStatus: true,
  paymentDateStatusCallback: false,
  paymentNextTypeStatus: false,
  paymentPlusTypeStatus: false,
  payOffScreenStatus: false,
  paymentPlusScreenStatus: false,
});
export const resetPaymentReviewStatus = (
  data: boolean
): Partial<PaymentState> => ({
  reviewComponentStatus: data,
  reviewPlusComponentStatus: false,
});
export const resetPaymentplusReviewStatus = (
  data: boolean
): Partial<PaymentState> => ({
  reviewPlusComponentStatus: data,
  reviewComponentStatus: data,
});

export const resetReviewPlus = (data: boolean) => ({
  thankYouComponentStatus: data,
  reviewComponentStatus: false,
  thanksPayOff: false,
  thanksPlus: true,
});
export const resetReviewPayoff = (data: boolean): Partial<PaymentState> => ({
  thankYouComponentStatus: data,
  reviewComponentStatus: false,
  thanksPayOff: true,
  thanksPlus: false,
});
export const resetReviewCancel = (data: boolean): Partial<PaymentState> => ({
  paymentTypeStatus: data,
  reviewComponentStatus: false,
  paymentDateStatusCallback: false,
  paymentMethodStatus: false,
  paymentNextTypeStatus: false,
});
export const resetReviewPaymentMethod = (
  data: boolean
): Partial<PaymentState> => ({
  paymentTypeStatus: false,
  reviewComponentStatus: false,
  paymentDateStatusCallback: false,
  paymentMethodStatus: data,
});
export const resetReviewPaymentType = (
  data: boolean
): Partial<PaymentState> => ({
  paymentNextTypeStatus: data,
  reviewComponentStatus: false,
  paymentDateStatusCallback: false,
  paymentTypeStatus: true,
  paymentPlusTypeStatus: false,
  paymentMethodStatus: false,
});
export const resetReviewPaymentTypePlusStatus = (
  data: boolean
): Partial<PaymentState> => ({
  paymentPlusTypeStatus: data,
  reviewComponentStatus: false,
  paymentDateStatusCallback: false,
  paymentTypeStatus: true,
  paymentNextTypeStatus: false,
  paymentPlusScreenStatus: true,
  paymentMethodStatus: false,
});
export const resetReviewPaymentDate = (
  data: boolean
): Partial<PaymentState> => ({
  payOffScreenStatus: true,
  paymentTypeStatus: false,
  reviewComponentStatus: false,
  paymentDateStatusCallback: data,
  removeSelect: true,
  payPlusScreenSummary: false,
  paymentMethodStatus: false,
});
export const resetReviewPaymentPlusDate = (
  data: boolean
): Partial<PaymentState> => ({
  removeSelect: true,
  payPlusScreenSummary: true,
  paymentTypeStatus: false,
  reviewComponentStatus: false,
  paymentDateStatusCallback: data,
  payOffScreenStatus: false,
  paymentMethodStatus: false,
});

export const resetDebitThanks = (): Partial<PaymentState> => ({
  reviewComponentStatus: false,
  thankYouComponentStatus: true,
});
export const resetReviewCacelBtn = (): Partial<PaymentState> => ({
  reviewComponentStatus: false,
  thankYouComponentStatus: false,
  debitDateView: false,
  debitMinSummaryView: false,
  paymentMethodDebitSummary: false,
  debitPayOffSummaryView: false,
  amountMinACHView: false,
  achMinSummaryView: false,
  achDateView: false,
  achDateType: "",
  achMinReviewView: false,
  achPayReviewView: false,
  amountPayOffACHView: false,
  achPayOffReviewView: false,
  paymentMethodACHSummary: false,
  payOffContinueBtn: false,
  achMultiView: false,
  achMinMultiSummaryView: false,
  achMinMultiReviewView: false,
  achPayOffSummaryView: false,
  achMultiMinView: false,
  achOtherThirdMultiAmount: "",
});
export const resetReviewEdit = (): Partial<PaymentState> => ({
  reviewComponentStatus: false,
  thankYouComponentStatus: false,
  debitDateView: false,
  debitMinSummaryView: false,
  paymentMethodDebitSummary: false,
  debitPayOffSummaryView: false,
  reviewMethodEditStatus: true,
  amountMinACHView: false,
  achMinSummaryView: false,
  achDateView: false,
  achDateType: "",
  achMinReviewView: false,
  achPayReviewView: false,
  amountPayOffACHView: false,
  achPayOffReviewView: false,
  paymentMethodACHSummary: false,
  payOffContinueBtn: false,
  achMultiView: false,
  achMinMultiSummaryView: false,
  achMinMultiReviewView: false,
  achPayOffSummaryView: false,
  achOtherThirdMultiAmount: "",
});
export const resetReviewEditDate = (): Partial<PaymentState> => ({
  reviewComponentStatus: false,
  debitDateView: true,
  debitMinSummaryView: true,
  paymentMethodDebitSummary: true,
});
export const resetReviewPayoffEditDate = (): Partial<PaymentState> => ({
  reviewComponentStatus: false,
  debitDateView: true,
  debitPayOffSummaryView: true,
  paymentMethodDebitSummary: true,
});
export const resetACHMultiThanks = (): Partial<PaymentState> => ({
  reviewComponentStatus: false,
  thankYouComponentStatus: true,
  multiThanksView: true,
});
export const resetACHReviewEditDate = (): Partial<PaymentState> => ({
  reviewComponentStatus: false,
  achDateView: true,
  achMultiView: false,
  achMinMultiReviewView: false,
  achOtherThirdMultiAmount: "first",
  debitMinSummaryView: false,
  achMinSummaryView: true,
});
export const resetACHPayoffReviewEditDate = (): Partial<PaymentState> => ({
  reviewComponentStatus: false,
  achDateView: true,
  achOtherThirdMultiAmount: "",
});
export const resetReviewACHEditAmount = (): Partial<PaymentState> => ({
  reviewComponentStatus: false,
  achDateView: false,
  amountPayOffACHView: true,
  debitPayOffSummaryView: false,
  achPayOffSummaryView: false,
  achOtherThirdMultiAmount: "",
});
export const resetReviewDebitEditAmount = (): Partial<PaymentState> => ({
  reviewComponentStatus: false,
  debitDateView: false,
  achDateView: false,
  amountPayOffDebitView: true,
  debitPayOffSummaryView: false,
});
export const resetReviewACHMinEditAmount = (): Partial<PaymentState> => ({
  reviewComponentStatus: false,
  achDateView: false,
  amountPayOffACHView: false,
  debitPayOffSummaryView: false,
  amountMinACHView: true,
  achMinSummaryView: false,
  achOtherThirdMultiAmount: "first",
});
export const resetACHMutiEditDate = (): Partial<PaymentState> => ({
  reviewComponentStatus: false,
  achMultiView: true,
  achMinMultiReviewView: false,
  reviewDateEditStatus: true,
  achOtherThirdMultiAmount: true,
  achMultiMinView: true,
});
export const resetACHMutiEditDate2 = (): Partial<PaymentState> => ({
  reviewComponentStatus: false,
  achMultiView: true,
  achMinMultiReviewView: false,
  reviewDateEditStatus: true,
  achOtherThirdMultiAmount: false,
  achMultiMinView: true,
});
export const resetACHThirdDateEdit = (): Partial<PaymentState> => ({
  reviewComponentStatus: false,
  achMultiView: true,
  achMinMultiReviewView: false,
  reviewDateEditStatus: true,
  thirdDateStatus: true,
  achOtherThirdMultiAmount: false,
});
export const resetACHMutiAmountEdit = (): Partial<PaymentState> => ({
  reviewComponentStatus: false,
  achMultiView: false,
  achMinMultiReviewView: false,
  achMinMultiSummaryView: false,
  achMultiMinView: false,
  debitDateView: false,
  achDateView: false,
  amountMinACHView: true,
});
export const resetACHMutiAmountEdit2 = (): Partial<PaymentState> => ({
  reviewComponentStatus: false,
  achMultiView: false,
  achMinMultiReviewView: false,
  achMinMultiSummaryView: false,
  achMultiMinView: false,
  debitDateView: false,
  achDateView: false,
  amountMinACHView: true,
  achOtherThirdMultiAmount: "first",
});
export const resetACHMultiSecondAmountEditChargeOff =
  (): Partial<PaymentState> => ({
    reviewComponentStatus: false,
    achMultiView: false,
    achMinMultiReviewView: false,
    achMinMultiSummaryView: false,
    achMultiMinView: true,
    debitDateView: false,
    achDateView: false,
    amountMinACHView: true,
    achOtherThirdMultiAmount: true,
  });
export const resetACHMultiThirdAmountEditChargeOff =
  (): Partial<PaymentState> => ({
    reviewComponentStatus: false,
    achMultiView: false,
    achMinMultiReviewView: false,
    achMinMultiSummaryView: false,
    achMultiMinView: true,
    debitDateView: false,
    achDateView: false,
    amountMinACHView: true,
    achOtherThirdMultiAmount: false,
  });
export const resetDebitMinAmountEdit = (): Partial<PaymentState> => ({
  reviewComponentStatus: false,
  debitDateView: false,
  achDateView: false,
  amountPayOffDebitView: false,
  debitPayOffSummaryView: false,
  amountMinDebitView: true,
  debitMinSummaryView: false,
  achOtherThirdMultiAmount: "",
});

export const resetDebitMinToActiveDropDown = (): Partial<PaymentState> => ({
  amountDropDownStatus: true,
  amountMinDebitView: false,
});
