import { useState, createContext, useContext } from "react";
import * as paymentHelper from "../Utils/Payment_Helper";
import { DefaultPaymentStateValues, PaymentState } from "../Utils/Payment_Types";

type PaymentContextType = {
  paymentGlobalState: PaymentState;
  updatePaymentGlobalState: (updates: Partial<PaymentState>) => void;
  handleDebitViewActive: () => void;
  handleACHViewActive: () => void;
  handleAchAmountDropDownView: () => void;
  handleAmountDropDownView: () => void;
  handleMinPayFromDebit: (data: boolean) => void;
  handleMinPayFromACH: (data: boolean) => void;
  handleACHSummary: () => void;
  handleMinAchMultiAmountSummary: () => void;
  handleDebitSummary: () => void;
  handleCloseMultiViewStatus: (data: boolean) => void;
  handlePayOffACHSummary: () => void;
  handlePayoffActiveDropdown: (data: boolean) => void;
  handleMultiViewStatus: (data: boolean) => void;
  handleDebitMinSummary: () => void;
  handlePayoffDebitSummary: () => void;
  handlePayoffAmount: () => void;
  handleMinDebitToActiveDropDown: () => void;
  handlePayoffACHDebitAmount: (data: boolean) => void;
  handleMinAchAmountSummary: () => void;
  handleMinACHSummary: () => void;
  handlePayoffACHAmount: () => void;
  handleAmountInactive: () => void;
  handlePayoffDebitAmount: (data: boolean) => void;
  handleMinAmountSummary: () => void;
  handleMinACHMultiSummary: () => void;
  handleMinACHToActiveDropDown: () => void;
  handlePaymentData: (data: boolean) => void;
  handlePaymentAndData: (data: boolean) => void;
  handlePaymentPayOffData: (data: boolean) => void;
  handlePlusSummary: () => void;
  handleNextSummart: () => void;
  handleDebitMinReview: () => void;
  handleDebitPayReview: () => void;
  handleACHMinReview: () => void;
  handleACHMinMultiReview: () => void;
  handleACHPayoffReview: () => void;
  handleDateCancel: () => void;
  handlePaymentCallBack: () => void;
  handlePaymentReviewStatus: (data: boolean) => void;
  handlePaymentPlusReviewStatus: (data: boolean) => void;
  handleReviewPlus: (data: boolean) => void;
  handleReviewPayoff: (data: boolean) => void;
  handlReviewPaymentPlusDate: (data: boolean) => void;
  handleReviewCancel: (data: boolean) => void;
  handleReviewPaymentMethod: (data: boolean) => void;
  handleReviewPaymentTypePlusStatus: (data: boolean) => void;
  handleReviewPaymentDate: (data: boolean) => void;
  handleReviewPaymentType: (data: boolean) => void;
  handleDebitThanks: () => void;
  handleReviewCacelBtn: () => void;
  handleReviewEdit: () => void;
  handleReviewEditDate: () => void;
  handleReviewPayoffEditDate: () => void;
  handleACHMultiThanks: () => void;
  handleACHReviewEditDate: () => void;
  handleACHPayoffReviewEditDate: () => void;
  handleReviewACHEditAmount: () => void;
  handlReviewDebitEditAmount: () => void;
  handleReviewACHMinEditAmount: () => void;
  handleACHMutiEditDate: (data: boolean) => void;
  handleACHThirdDateEdit: () => void;
  handleACHMutiAmountEdit: (data: boolean) => void;
  handleACHMultiSecondAmountEditChargeOff: () => void;
  handleACHMultiThirdAmountEditChargeOff: () => void;
  handleDebitMinAmountEdit: () => void;
  handleDebitMinToActiveDropDown: () => void;
};

const PaymentContext = createContext<PaymentContextType | null>(null);

export const PaymentProvider: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  const [paymentGlobalState, setPaymentGlobalState] = useState<PaymentState>(
    DefaultPaymentStateValues
  );
  const updatePaymentGlobalState = (updates: Partial<PaymentState>) => {
    setPaymentGlobalState((prev) => ({ ...prev, ...updates }));
  };

  const handleDebitViewActive = () =>
    updatePaymentGlobalState(paymentHelper.resetDebitFlow());
  const handleACHViewActive = () =>
    updatePaymentGlobalState(paymentHelper.resetACHFlow());
  const handleAmountInactive = () =>
    updatePaymentGlobalState(paymentHelper.resetAmountInActive());
  const handleMinAmountSummary = () =>
    updatePaymentGlobalState(paymentHelper.resetMinAmount());
  const handleMinAchAmountSummary = () =>
    updatePaymentGlobalState(paymentHelper.resetMinAchAmount());
  const handlePayoffAmount = () =>
    updatePaymentGlobalState(paymentHelper.resetPayOffAmountSummary());
  const handlePayoffACHAmount = () =>
    updatePaymentGlobalState(paymentHelper.resetPayoffACHAmountSummay());
  const handleDebitMinSummary = () =>
    updatePaymentGlobalState(paymentHelper.resetDebitMinSummary());
  const handleMinACHSummary = () =>
    updatePaymentGlobalState(paymentHelper.resetMinACHSummary());
  const handleMinACHMultiSummary = () =>
    updatePaymentGlobalState(paymentHelper.resetMinACHMultiSummary());
  const handlePayoffDebitSummary = () =>
    updatePaymentGlobalState(paymentHelper.resetPayoffDebitSummary());
  const handlePayoffDebitAmount = (data: boolean) =>
    updatePaymentGlobalState(paymentHelper.resetPayoffDebitAmount(data));
  const handlePayoffACHDebitAmount = (data: boolean) =>
    updatePaymentGlobalState(paymentHelper.resetPayoffACHDebitAmount(data));
  const handleMinACHToActiveDropDown = () =>
    updatePaymentGlobalState(paymentHelper.resetMinACHToActiveDropDown());
  const handleMinDebitToActiveDropDown = () =>
    updatePaymentGlobalState(paymentHelper.resetMinDebitToActiveDropDown());
  const handlePayOffACHSummary = () =>
    updatePaymentGlobalState(paymentHelper.resetPayoffACHAmountSummay());

  const handleMultiViewStatus = (data: boolean) =>
    updatePaymentGlobalState(paymentHelper.resetMultiViewStatus(data));

  const handleCloseMultiViewStatus = (data: boolean) =>
    updatePaymentGlobalState(paymentHelper.resetCloseMultiViewStatus(data));
  const handlePayoffActiveDropdown = (isAmountPayOff: boolean) => {
    if (isAmountPayOff) {
      updatePaymentGlobalState(
        paymentHelper.resetPayoffToActiveDropDownForDebit()
      );
    } else {
      updatePaymentGlobalState(
        paymentHelper.resetPayoffToActiveDropDownForNotDebit()
      );
    }
  };

  const handleMinAchMultiAmountSummary = () =>
    updatePaymentGlobalState(paymentHelper.resetMinACHMultiAmountSummary());
  const handleDebitSummary = () =>
    updatePaymentGlobalState({ paymentMethodDebitSummary: true });
  const handleACHSummary = () =>
    updatePaymentGlobalState({ paymentMethodACHSummary: true });

  const handleMinPayFromDebit = (data: boolean) =>
    updatePaymentGlobalState({
      amountMinDebitView: data,
      amountDropDownStatus: false,
    });

  const handleMinPayFromACH = (data: boolean) =>
    updatePaymentGlobalState({
      amountMinACHView: data,
      amountDropDownStatus: false,
      achAmountDropDownStatus: false,
    });

  const handleAmountDropDownView = () => {
    updatePaymentGlobalState({
      amountDropDownStatus: true,
      inactivePaymentAmount: false,
      achAmountDropDownStatus: false,
      achMultiMinView: false,
    });
  };
  const handleAchAmountDropDownView = () => {
    updatePaymentGlobalState({
      amountDropDownStatus: false,
      achAmountDropDownStatus: true,
      inactivePaymentAmount: false,
      achMultiMinView: false,
    });
  };

  const handlePaymentData = (data: boolean) => {
    updatePaymentGlobalState(paymentHelper.resetPaymentDate(data));
  };
  const handlePaymentAndData = (data: boolean) => {
    updatePaymentGlobalState(paymentHelper.resetPaymentAndDate(data));
  };
  const handlePaymentPayOffData = (data: boolean) => {
    updatePaymentGlobalState(paymentHelper.resetPaymentPayOffDate(data));
  };
  const handlePlusSummary = () => {
    updatePaymentGlobalState(paymentHelper.resetPlusSummary());
  };
  const handleNextSummart = () => {
    updatePaymentGlobalState(paymentHelper.resetNextSummary());
  };

  const handleDebitMinReview = () => {
    updatePaymentGlobalState(paymentHelper.resetDebitMinReviewStatus());
  };
  const handleDebitPayReview = () => {
    updatePaymentGlobalState(paymentHelper.resetDebitPayReviewStatus());
  };
  const handleACHMinReview = () => {
    updatePaymentGlobalState(paymentHelper.resetACHMinReviewStatus());
  };
  const handleACHMinMultiReview = () => {
    updatePaymentGlobalState(paymentHelper.resetACHMinMultiReviewStatus());
  };
  const handleACHPayoffReview = () => {
    updatePaymentGlobalState(paymentHelper.resetACHPayoffReviewStatus());
  };
  const handlePaymentCallBack = () => {
    updatePaymentGlobalState(paymentHelper.resetPaymentCallBack());
  };
  const handlePaymentReviewStatus = (data: boolean) => {
    updatePaymentGlobalState(paymentHelper.resetPaymentReviewStatus(data));
  };
  const handlePaymentPlusReviewStatus = (data: boolean) => {
    updatePaymentGlobalState(paymentHelper.resetPaymentplusReviewStatus(data));
  };
  const handleReviewPlus = (data: boolean) => {
    updatePaymentGlobalState(paymentHelper.resetReviewPlus(data));
  };
  const handleReviewPayoff = (data: boolean) => {
    updatePaymentGlobalState(paymentHelper.resetReviewPayoff(data));
  };
  const handleReviewCancel = (data: boolean) => {
    updatePaymentGlobalState(paymentHelper.resetReviewCancel(data));
  };
  const handleReviewPaymentMethod = (data: boolean) => {
    updatePaymentGlobalState(paymentHelper.resetReviewPaymentMethod(data));
  };
  const handleReviewPaymentType = (data: boolean) => {
    updatePaymentGlobalState(paymentHelper.resetReviewPaymentType(data));
  };
  const handleReviewPaymentTypePlusStatus = (data: boolean) => {
    updatePaymentGlobalState(
      paymentHelper.resetReviewPaymentTypePlusStatus(data)
    );
  };
  const handleReviewPaymentDate = (data: boolean) => {
    updatePaymentGlobalState(paymentHelper.resetReviewPaymentDate(data));
  };
  const handlReviewPaymentPlusDate = (data: boolean) => {
    updatePaymentGlobalState(paymentHelper.resetReviewPaymentPlusDate(data));
  };

  const handleDateCancel = () => {
    updatePaymentGlobalState(paymentHelper.resetDateCancel());
  };

  const handleDebitThanks = () => {
    updatePaymentGlobalState(paymentHelper.resetDebitThanks());
  };
  const handleReviewCacelBtn = () => {
    updatePaymentGlobalState(paymentHelper.resetReviewCacelBtn());
  };
  const handleReviewEdit = () => {
    updatePaymentGlobalState(paymentHelper.resetReviewEdit());
  };
  const handleReviewEditDate = () => {
    updatePaymentGlobalState(paymentHelper.resetReviewEditDate());
  };
  const handleReviewPayoffEditDate = () => {
    updatePaymentGlobalState(paymentHelper.resetReviewPayoffEditDate());
  };
  const handleACHMultiThanks = () => {
    updatePaymentGlobalState(paymentHelper.resetACHMultiThanks());
  };
  const handleACHReviewEditDate = () => {
    updatePaymentGlobalState(paymentHelper.resetACHReviewEditDate());
  };
  const handleACHPayoffReviewEditDate = () => {
    updatePaymentGlobalState(paymentHelper.resetACHPayoffReviewEditDate());
  };
  const handleReviewACHEditAmount = () => {
    updatePaymentGlobalState(paymentHelper.resetReviewACHEditAmount());
  };
  const handlReviewDebitEditAmount = () => {
    updatePaymentGlobalState(paymentHelper.resetReviewDebitEditAmount());
  };
  const handleReviewACHMinEditAmount = () => {
    updatePaymentGlobalState(paymentHelper.resetReviewACHMinEditAmount());
  };
  const handleACHMutiEditDate = (isNotPaymentCheck: boolean) => {
    if (isNotPaymentCheck)
      updatePaymentGlobalState(paymentHelper.resetACHMutiEditDate());
    else updatePaymentGlobalState(paymentHelper.resetACHMutiEditDate2());
  };
  const handleACHThirdDateEdit = () => {
    updatePaymentGlobalState(paymentHelper.resetACHThirdDateEdit());
  };
  const handleACHMutiAmountEdit = (isDelinquecy: boolean) => {
    if (isDelinquecy)
      updatePaymentGlobalState(paymentHelper.resetACHMutiAmountEdit());
    else updatePaymentGlobalState(paymentHelper.resetACHMutiAmountEdit2());
  };
  const handleACHMultiSecondAmountEditChargeOff = () => {
    updatePaymentGlobalState(
      paymentHelper.resetACHMultiSecondAmountEditChargeOff()
    );
  };
  const handleACHMultiThirdAmountEditChargeOff = () => {
    updatePaymentGlobalState(
      paymentHelper.resetACHMultiThirdAmountEditChargeOff()
    );
  };
  const handleDebitMinAmountEdit = () => {
    updatePaymentGlobalState(paymentHelper.resetDebitMinAmountEdit());
  };

  const handleDebitMinToActiveDropDown = () => {
    updatePaymentGlobalState(paymentHelper.resetDebitMinToActiveDropDown());
  };

  const values = {
    handleDebitViewActive,
    handleACHViewActive,
    handleAchAmountDropDownView,
    handleAmountDropDownView,
    handleMinPayFromDebit,
    handleMinPayFromACH,
    handleACHSummary,
    handleMinAchMultiAmountSummary,
    handleDebitSummary,
    handleCloseMultiViewStatus,
    handlePayOffACHSummary,
    handlePayoffActiveDropdown,
    handleMultiViewStatus,
    handleDebitMinSummary,
    handlePayoffDebitSummary,
    handlePayoffAmount,
    handleMinDebitToActiveDropDown,
    handlePayoffACHDebitAmount,
    handleMinAchAmountSummary,
    handleMinACHSummary,
    handlePayoffACHAmount,
    handleAmountInactive,
    handlePayoffDebitAmount,
    handleMinAmountSummary,
    handleMinACHMultiSummary,
    handleMinACHToActiveDropDown,
    handlePaymentData,
    handlePaymentAndData,
    handlePaymentPayOffData,
    handlePlusSummary,
    handleNextSummart,
    handleDebitMinReview,
    handleDebitPayReview,
    handleACHMinReview,
    handleACHMinMultiReview,
    handleACHPayoffReview,
    handleDateCancel,
    handlePaymentCallBack,
    handlePaymentReviewStatus,
    handlePaymentPlusReviewStatus,
    handleReviewPlus,
    handleReviewPayoff,
    handlReviewPaymentPlusDate,
    handleReviewCancel,
    handleReviewPaymentMethod,
    handleReviewPaymentTypePlusStatus,
    handleReviewPaymentDate,
    handleReviewPaymentType,
    handleDebitThanks,
    handleReviewCacelBtn,
    handleReviewEdit,
    handleReviewEditDate,
    handleReviewPayoffEditDate,
    handleACHMultiThanks,
    handleACHReviewEditDate,
    handleACHPayoffReviewEditDate,
    handleReviewACHEditAmount,
    handlReviewDebitEditAmount,
    handleReviewACHMinEditAmount,
    handleACHMutiEditDate,
    handleACHThirdDateEdit,
    handleACHMutiAmountEdit,
    handleACHMultiSecondAmountEditChargeOff,
    handleACHMultiThirdAmountEditChargeOff,
    handleDebitMinAmountEdit,
    handleDebitMinToActiveDropDown,

    paymentGlobalState,
    updatePaymentGlobalState,
  };

  return (
    <PaymentContext.Provider value={values}>{children}</PaymentContext.Provider>
  );
};

export const usePaymentHandler = () => {
  const ctx = useContext(PaymentContext);

  if (!ctx) {
    throw new Error("usePaymentContext must be used inside <PaymentProvider>");
  }

  return ctx;
};
