export interface PaymentState {
  paymentTypeStatus: boolean;
  paymentDateStatusCallback: boolean;
  reviewComponentStatus: boolean;
  reviewPlusComponentStatus: boolean;
  thankYouComponentStatus: boolean;
  paymentMethodStatus: boolean;
  paymentNextTypeStatus: boolean;
  paymentPlusTypeStatus: boolean;
  paymentDateStatusPlusCallback: boolean;
  payOffScreenStatus: boolean;
  paymentPlusScreenStatus: boolean;
  payPlusScreenSummary: boolean;
  removeSelect: boolean;
  thanksPlus: boolean;
  thanksPayOff: boolean;
  paymentDateStatusPayOffCallBack: boolean;
  amountDropDownStatus: boolean;
  amountMinDebitView: boolean;
  methodInitialView: boolean;
  debitDateView: boolean;
  amountPayOffDebitView: boolean;
  debitMinReviewView: boolean;
  debitPayReviewView: boolean;
  debitDateType: string;
  debitMinSummaryView: boolean;
  paymentMethodDebitSummary: boolean;
  debitPayOffSummaryView: boolean;
  inactivePaymentAmount: boolean;
  paymentMethodACHSummary: boolean;
  achAmountDropDownStatus: boolean;
  AmountDropDownStatus: boolean;
  amountMinACHView: boolean;
  achMinSummaryView: boolean;
  achDateView: boolean;
  achDateType: string;
  achMinReviewView: boolean;
  achPayReviewView: boolean;
  amountPayOffACHView: boolean;
  achPayOffReviewView: boolean;
  payOffContinueBtn: boolean;
  achMultiView: boolean;
  achMinMultiSummaryView: boolean;
  achMinMultiReviewView: boolean;
  multiThanksView: boolean;
  achMultiMinView: boolean;
  achPayOffSummaryView: boolean;
  achPayOffDateDesStaus: boolean;
  achMinDateDesStaus: boolean;
  achOtherThirdMultiAmount: string | boolean;
  paymentTypeThanks: string;
  reviewDateEditStatus: boolean;
  reviewMethodEditStatus: boolean;
  chargeOffPayment3Check: boolean;
  thirdDateStatus: boolean;
  accountNumber: string;
  routingNumber: string;
  apiAccountNumber: string;
  methodSelect: boolean;
}

export const DefaultPaymentStateValues = {
  paymentTypeStatus: true,
  paymentDateStatusCallback: false,
  reviewComponentStatus: false,
  reviewPlusComponentStatus: false,
  thankYouComponentStatus: false,
  paymentMethodStatus: false,
  paymentNextTypeStatus: false,
  paymentPlusTypeStatus: false,
  paymentDateStatusPlusCallback: false,
  payOffScreenStatus: false,
  paymentPlusScreenStatus: false,
  payPlusScreenSummary: false,
  removeSelect: false,
  thanksPlus: false,
  thanksPayOff: false,
  paymentDateStatusPayOffCallBack: false,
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
  paymentTypeThanks: "",
  reviewDateEditStatus: false,
  reviewMethodEditStatus: false,
  chargeOffPayment3Check: false,
  thirdDateStatus: false,
  accountNumber: "",
  routingNumber: "",
  apiAccountNumber: "",
  methodSelect: false,
  AmountDropDownStatus: false,
};

// export type PaymentStateUpdater = (updates: Partial<PaymentState>) => void;

export interface ACSReviewAuthorizationProps {
  isDeliquency: boolean;
  reviewDebitPayOffToParentDate: (value: boolean) => void;
  reviewDebitToParentThanks: (value: boolean) => void;
  achMultiReviewToThanks: (value: boolean) => void;
  paymentTypeToParent: (type: string) => void;
}

export type ACSReviewState = {
  showDebitcardModal: boolean;
  showACHModal: boolean;
  checkVal: boolean;
  accountNumber: string;
  routingNumber: string;
  apiAccountNumber: string;
  maskedDebitNumber: string;
  debitPaymentAmount: number;
};

export interface Payment {
  applNo: string;
  amount: string | number;
  paymentAmount?: string | number;
  paymentDate?: string;
}

export interface ProcessedPayment {
  applNo: string;
  paymentAmount: string;
  paymentDate: string;
}

export type PaymentFulfillmentState = {
  isFulfilled: boolean;
  nextFlag: boolean;
};

export interface PaymentData {
  postedPayments: any;
  statusValue?: number;
}

export interface PaymentItem {
  applNo: string;
  balanceAmount?: number;
  rebateAmount?: number;
  amount?: number | string;
  paymentDate?: string;
  paymentAmount?: string;
}

export type DebitAmountProps = {
  paymentFlag: string;
  paymentTypeToParent: (type: string) => void;
  reviewDebitToParentThanks: (value: boolean) => void;
};

export type ACHMinAmountProps = {
  state: ACSReviewState;
  paymentTypeToParent: (type: string) => void;
  reviewDebitToParentThanks: (value: boolean) => void;
};

export type ACHPaymentProps = {
  viewType: "multiView" | "singleView";
  state: ACSReviewState;
  paymentTypeToParent: (type: string) => void;
  achMultiReviewToThanks: (value: boolean) => void;
  reviewDebitToParentThanks: (value: boolean) => void;
};

export interface PaymentTransaction {
  payment?: string;
  payment1?: string;
  payment2?: string;
  payment3?: string;
  amount: string | number;
  applNo: string;
}

export interface MultiTransaction {
  amount: number;
}
export type PaymentConfig = {
  schedulePayment2: boolean;
  schedulePayment3: boolean;
  paymentInput1: number;
  paymentInput2: number;
  paymentInput3: number;
  minPay2?: number;
  minPay3?: number;
};

export interface OutstandingPayment {
  paymentNumber: string;
  loanStatusCode: string;
  balanceAmount: number;
  applNo: string;
  minPaymentDue: number;
}

export interface ACHPaymentChargeOffState {
  isPayOffLoanCont: boolean;
  isDebitCardMinimumPayCont: boolean;
  debitSplitAmount: string;
  isSchedulePayment3: boolean;
}

export interface ACHPaymentOtherAmountState {
  paymentInput1: string;
  paymentInput2: string;
  paymentInput3: string;
  minimumPay: number;
  isSchedulePayment2: boolean;
  isSchedulePayment3: boolean;
  achMultiMinSummary: boolean;
  enableContinueBtn: boolean;
}
