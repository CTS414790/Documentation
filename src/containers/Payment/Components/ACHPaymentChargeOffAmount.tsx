import React, { FC } from "react";
import { Box } from "native-base";
import { ACHPaymentChargeOffState, PaymentState } from "../Utils/Payment_Types";
import AmountForm from "./AmountForm";
import DebitViewForm from "./DebitViewForm";
import ACHOtherPaymentSelection from "./ACHOtherPaymentSelection";
import PayoffAmountSelection from "./PayoffAmountSelection";
import MinimumSummaryForm from "./MinimumSummaryForm";
import MultiSummaryForm from "./MultiSummaryForm";
import PayoffSummaryForm from "./PayoffSummaryForm";
import { usePaymentHandler } from "../CustomHooks/usePaymentHandler";

interface HandlerFunctions {
  updateState: (updates: Partial<ACHPaymentChargeOffState>) => void;
}

interface ACHPaymentChargeOffAmountProps extends HandlerFunctions {
  state: ACHPaymentChargeOffState;
}

const ACHPaymentChargeOffAmount: FC<ACHPaymentChargeOffAmountProps> = ({
  state,
  updateState,
}) => {
  const { paymentGlobalState } = usePaymentHandler();
  const {
    amountDropDownStatus,
    achAmountDropDownStatus,
    amountMinDebitView,
    amountMinACHView,
    amountPayOffDebitView,
    amountPayOffACHView,
    debitMinSummaryView,
    achMinSummaryView,
    achMinMultiSummaryView,
    debitPayOffSummaryView,
    achPayOffSummaryView,
  } = paymentGlobalState;
  return (
    <Box top="2%">
      {/* Amount Form to choose Min / Payoff */}
      {(amountDropDownStatus || achAmountDropDownStatus) && <AmountForm />}

      {/* UI for Min amount for Debit Card Payment */}
      {amountMinDebitView && (
        <DebitViewForm state={state} updateState={updateState} />
      )}

      {/* UI for Min/other amount for ACH payment*/}
      {amountMinACHView && (
        <ACHOtherPaymentSelection updateState={updateState} />
      )}

      {/* UI for Payoff for both ACH and Debit Payment */}
      {(amountPayOffDebitView || amountPayOffACHView) && (
        <PayoffAmountSelection updateState={updateState} />
      )}

      {/* Min amount Summary form  */}
      {(debitMinSummaryView || achMinSummaryView) && (
        <MinimumSummaryForm state={state} />
      )}

      {/* Other amount Summary form for ACH payment */}
      {achMinMultiSummaryView && <MultiSummaryForm state={state} />}

      {/* Payoff summary form ACH and Debit*/}
      {(debitPayOffSummaryView || achPayOffSummaryView) && (
        <PayoffSummaryForm />
      )}
    </Box>
  );
};

export default React.memo(ACHPaymentChargeOffAmount);
