import React, { useState, useContext } from "react";
import { View } from "native-base";
import { ACHPaymentChargeOffState } from "./Utils/Payment_Types";
import ACHPaymentChargeOffAmount from "./Components/ACHPaymentChargeOffAmount";
import { usePaymentStyles } from "../../containers/styles/ACHPaymentAmountStyle";
import { ImageContext } from "../context/context";
import PaymentTitle from "./Components/PaymentTitle";
import SelectOptionDropDown from "./Components/SelectOptionDropDown";
import AccordionComponent from "./AccordianComponent";
import { usePaymentHandler } from "./CustomHooks/usePaymentHandler";

const ACSPaymentAmount = ({
  isDeliquency,
}: {
  isDeliquency: boolean;
}) => {
  const { paymentGlobalState } = usePaymentHandler();
  const {
    amountDropDownStatus,
    debitMinSummaryView,
    achMinSummaryView,
    achMinMultiSummaryView,
    debitPayOffSummaryView,
    achAmountDropDownStatus,
    amountMinDebitView,
    amountMinACHView,
    amountPayOffDebitView,
    amountPayOffACHView,
    inactivePaymentAmount,
  } = paymentGlobalState;
  const styles = usePaymentStyles();
  const { assets: imageData } = useContext(ImageContext);

  const [state, setState] = useState<ACHPaymentChargeOffState>({
    isPayOffLoanCont: false,
    isDebitCardMinimumPayCont: false,
    debitSplitAmount: "",
    isSchedulePayment3: false,
  });

  const updateState = (updates: Partial<ACHPaymentChargeOffState>) => {
    setState((prev) => ({ ...prev, ...updates }));
  };

  const AccordianComponent = () => {
    if (isDeliquency) {
      return <AccordionComponent state={state} updateState={updateState} />;
    }
    return (
      <ACHPaymentChargeOffAmount state={state} updateState={updateState} />
    );
  };

  const shouldShowInitialView =
    (!amountDropDownStatus &&
      !achAmountDropDownStatus &&
      !amountMinDebitView &&
      !amountMinACHView &&
      !amountPayOffDebitView &&
      !amountPayOffACHView) ||
    debitMinSummaryView ||
    debitPayOffSummaryView ||
    achMinSummaryView;

  const showDropDown =
    !state.isDebitCardMinimumPayCont &&
    !state.isPayOffLoanCont &&
    !debitMinSummaryView &&
    !achMinSummaryView &&
    !debitPayOffSummaryView &&
    !achMinMultiSummaryView;

  const renderHeaderView = () => (
    <PaymentTitle
      displayText="PaymentAmountHeader"
      isInActive={shouldShowInitialView}
      titleIndex={2}
    />
  );

  return (
    <View style={styles.headView}>
      <View style={styles.mainBody}>
        {renderHeaderView()}
        {shouldShowInitialView ? (
          showDropDown || inactivePaymentAmount ? (
            <SelectOptionDropDown
              isInActive
              onDropdownPress={() => setState((prev) => ({ ...prev }))}
              showDivider={false}
              imageIcon={imageData.dropdownWhiteIcon}
              textColor="colorTheme.paymentTypeChargeOffInactiveSelectText"
            />
          ) : (
            AccordianComponent()
          )
        ) : (
          AccordianComponent()
        )}
      </View>
    </View>
  );
};

export default ACSPaymentAmount;
