import React, { useState, useEffect, useContext } from "react";
import { HStack, VStack, View } from "native-base";
import { Image, TouchableOpacity } from "react-native";
import { useSelector } from "react-redux";
import { ImageContext } from "../../containers/context/context";

import styles from "../styles/loanMiddleViewStyles";
import TextComponent from "./CustomComponents/TextComponent";
import { IS_FAST_FUND, IS_HELP_FULL, IS_LEVEL_UP } from "../../utils/AppUtils";
import moment from "moment";

interface LoanScheduleState {
  counter: number;
  circleLength: number;
  circleLowerValue: Array<any>;
  amountDue: string;
  nextPaymentDueDate: string;
  homeLoanStatusCode: string;
  chargeOffData: number[];
  Data: number;
  lastAmount: string;
  expandTray: boolean;
}

const LoanScheduleMiddleView: React.FC = () => {
  const { assets: imageData } = useContext(ImageContext);
  const { homeReducer } = useSelector((state: any) => state);
  const customerData =
    homeReducer?.storedHomeData?.accountHeader?.customerLoanStatusData;
  const [state, setState] = useState<LoanScheduleState>({
    expandTray: true,
    counter: 0,
    circleLength: 0,
    circleLowerValue: [],
    amountDue: "0.00",
    nextPaymentDueDate: "",
    homeLoanStatusCode: "",
    chargeOffData: [],
    Data: 0,
    lastAmount: "0.00",
  });

  const imageChange = () => {
    setState((prev) => ({
      ...prev,
      expandTray: !prev.expandTray,
    }));
  };

  useEffect(() => {
    const initializeData = async () => {
      const currentFullScheduleInfo =
        homeReducer.storedHomeData.currentFullScheduleInfo;
      const circleLength = currentFullScheduleInfo.length;
      let counter = 0;
      let nextPaymentDueDate = "";

      // Find counter and next payment date
      currentFullScheduleInfo?.forEach((item) => {
        if (item.pmtApplNo > 0) {
          counter = item.paymentNumber;
        }
        if (item.loanStatusCode === "N") {
          nextPaymentDueDate = item.pmtDueDate;
        }
      });

      // Set initial state
      setState((prev) => ({
        ...prev,
        circleLowerValue: currentFullScheduleInfo,
        circleLength,
        counter,
        nextPaymentDueDate,
        homeLoanStatusCode:
          currentFullScheduleInfo.find((item) => item.loanStatusCode !== null)
            ?.loanStatusCode || "",
      }));

      // Handle charge off or delinquency cases
      if (customerData?.chargeOff || customerData?.delinquency) {
        const payAmount = currentFullScheduleInfo
          .filter((item) => item.missedPayment)
          .map((item) => item.paymentDueAmount);

        const chargeOffData = payAmount.filter((amount) => amount != null);
        const Data = chargeOffData.reduce((a, b) => a + b, 0);

        setState((prev) => ({
          ...prev,
          chargeOffData,
          Data,
          amountDue: Data.toFixed(2),
          lastAmount:
            currentFullScheduleInfo[circleLength - 1].paymentDueAmount.toFixed(
              2
            ),
        }));
      } else {
        setState((prev) => ({
          ...prev,
          amountDue:
            currentFullScheduleInfo[counter - 1]?.paymentDueAmount.toFixed(2) ||
            "0.00",
          lastAmount:
            currentFullScheduleInfo[circleLength - 1]?.paymentDueAmount.toFixed(
              2
            ) || "0.00",
        }));
      }
    };

    initializeData();
  }, [homeReducer.storedHomeData]);

  const renderInstallmentPaymentView = () => {
    const getNextPaymentColor = (customerData: any) => {
      if (customerData?.delinquency) {
        return IS_HELP_FULL || IS_FAST_FUND
          ? "colorTheme.loanSchLeftAmount"
          : "colorTheme.loanSchAmount";
      }
      return "colorTheme.loanSchNxt";
    };

    const getAmountColor = (customerData: any) => {
      if (
        (customerData?.goodStanding || customerData?.delinquency) &&
        IS_LEVEL_UP
      ) {
        return "colorTheme.loanSchAmount1";
      }
      return "colorTheme.loanSchAmount";
    };

    const getAmountContainerBg = (customerData: any) => {
      return customerData?.delinquency
        ? "colorTheme.loanSchChargeOffBoxBack"
        : "colorTheme.loanSchMidBox";
    };
    const nextPaymentColor = getNextPaymentColor(customerData);
    const amountColor = getAmountColor(customerData);
    const amountContainerBg = getAmountContainerBg(customerData);

    return (
      <View style={styles.paymentCompleteOuterContainer}>
        <View style={styles.nextPaymentContainer}>
          <TextComponent
            content="NextPayment"
            color={nextPaymentColor}
            fontFamily="fontBrand.loanSchMidTitle"
            style={styles.nextPaymentTextStyle}
          />

          <View style={styles.nextPaymentValueContainer}>
            <TextComponent
              content={`${state.counter}`}
              fontFamily="fontBrand.loanSchMidData"
              color={nextPaymentColor}
              style={styles.nextPaymentValueTextStyle}
            />

            <TextComponent
              content="of"
              color={nextPaymentColor}
              style={styles.nextPaymentValueTextStyle}
            />

            <TextComponent
              content={`${state.circleLength}`}
              fontFamily="fontBrand.loanSchMidData"
              color={nextPaymentColor}
              style={styles.nextPaymentValueTextStyle}
            />
          </View>
        </View>

        <View
          backgroundColor={amountContainerBg}
          style={styles.amountContainer}
        >
          <TextComponent
            content="repaymentPayment"
            color={amountColor}
            fontFamily="fontBrand.loanSchMidTitle"
            style={styles.nextPaymentTextStyle}
          />

          <TextComponent
            content={`$${state.amountDue}`}
            color={amountColor}
            fontFamily="fontBrand.loanSchMidData"
            style={styles.nextPaymentValueTextStyle}
          />
        </View>
      </View>
    );
  };

  const renderIconTray = () => {
    const leftTrayItems = [
      { icon: imageData.PayReceived, label: "paymentReceived" },
      { icon: imageData.MissPayment, label: "missedPayment" },
      { icon: imageData.RegPayment, label: "regularPayment" },
      { icon: imageData.CurPayment, label: "currentPayment" },
    ];

    const rightTrayItems = [
      { icon: imageData.LoanTrayDueDate, label: "dueDate" },
      { icon: imageData.InterestAcc, label: "interestAccrued" },
      { icon: imageData.PayAmount, label: "PaymentAmountHeader" },
      { icon: imageData.PrincipalBal, label: "principalBalance" },
    ];
    const TrayItem = ({ icon, label }: { icon: any; label: string }) => (
      <HStack style={styles.horizontalStackStyle}>
        <Image source={icon} alt={label} style={styles.iconStyle} />
        <TextComponent
          content={label}
          color="colorTheme.loanSchMiddleTitle"
          style={styles.TextStyle}
          fontFamily="fontBrand.loanSchListIconDetails"
          fontWeight="600"
        />
      </HStack>
    );

    return (
      <View style={styles.expandIconTrayContainer}>
        <VStack style={styles.verticalStackStyle}>
          {leftTrayItems.map((item, idx) => (
            <TrayItem key={idx} icon={item.icon} label={item.label} />
          ))}
        </VStack>

        <VStack style={styles.verticalStackStyle}>
          {rightTrayItems.map((item, idx) => (
            <TrayItem key={idx} icon={item.icon} label={item.label} />
          ))}
        </VStack>
      </View>
    );
  };

  return (
    <View style={{ alignItems: "center" }}>
      {!customerData?.paidOff && !customerData?.chargeOff && (
        <>
          {renderInstallmentPaymentView()}
          {state.nextPaymentDueDate && (
            <View style={styles.duedateContainer}>
              <TextComponent
                content={"loanScheduleLast"}
                color={"colorTheme.loanSchTitle"}
                fontFamily="fontBrand.loanSchMidFinal"
                style={styles.dueDateFontStyle}
              />

              <TextComponent
                content={moment(state.nextPaymentDueDate).format("MM/DD/YYYY")}
                color={"colorTheme.loanSchTitle"}
                fontFamily="fontBrand.loanSchMidFinalData"
                style={styles.dueDateFontStyle}
              />
            </View>
          )}
        </>
      )}

      <View style={styles.iconTrayContainer}>
        <TouchableOpacity onPress={imageChange}>
          <Image
            source={
              !state.expandTray
                ? imageData.InactiveIconTray
                : imageData.ActiveIconTray
            }
            alt="TrayTextIcon"
            style={styles.iconTrayInnerImageStyle}
          />
        </TouchableOpacity>
      </View>
      {state.expandTray && renderIconTray()}
    </View>
  );
};

export default LoanScheduleMiddleView;
