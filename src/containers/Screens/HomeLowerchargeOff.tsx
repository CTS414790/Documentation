import { View } from "native-base";
import React, { FC, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import * as PaymentServices from "../../services/PaymentServices";
import { PAYMENT_DETAILS } from "../../store/actions/payment/types";
import { STORED_TOKEN } from "../../store/actions/token/types";
import styles from "../styles/HomeLowerchargeOffStyles";
import TextComponent from "./CustomComponents/TextComponent";
import { thousandFormatterMethod } from "../../containers/Payment/Utils/Payment_Utils";
import DividerComponent from "../../containers/Payment/Components/DividerComponent";

interface ChargeOffData {
  loanStatusCode: string;
  balanceAmount: number;
  [key: string]: any;
}

const HomeLowerchargeOff: FC = () => {
  const dispatch = useDispatch();
  const { token } = useSelector((state: any) => state.tokenReducer);

  const [state, setState] = useState({
    chargeOffData: [] as ChargeOffData[],
    totalBalAmount: 0,
  });

  useEffect(() => {
    getPaymentInitialCall();
  }, []);

  const getPaymentInitialCall = async () => {
    const paymentData = await PaymentServices.getPayment(
      token,
      "A", // Default Payment mode
      "0001-01-01", // Default Date
      false // Default deletePendingTransactions
    );

    if (!paymentData) {
      dispatch({ type: PAYMENT_DETAILS, payload: undefined });
    } else if (paymentData.data) {
      if (paymentData.data.outstandingPayments !== null) {
        const missedData = paymentData.data.outstandingPayments.filter(
          (item: ChargeOffData) => item.loanStatusCode === "C"
        );
        setState({
          totalBalAmount: paymentData.data.totalBalanceAmount,
          chargeOffData: missedData,
        });
      }
      dispatch({
        type: PAYMENT_DETAILS,
        payload: { storedPaymentData: paymentData.data },
      });
      dispatch({
        type: STORED_TOKEN,
        payload: { token: paymentData.data.tokenToUse },
      });
    }
  };

  if (state.chargeOffData.length === 0) {
    return null;
  }

  return (
    <View style={styles.mainView}>
      <TextComponent
        content="homeLowerchargeOffPay"
        color="colorTheme.homeLowChargeOffPay"
        style={styles.repaymentpaidOffTextStyle}
        fontFamily="fontBrand.homeLowerchargeOffPay"
        textAlign="center"
      />
      <TextComponent
        content={`$${thousandFormatterMethod(state.totalBalAmount)}`}
        color="colorTheme.homeLowChargeOffPayAmt"
        style={styles.repaymentpaidOffTextStyle}
        fontFamily="fontBrand.homeLowerchargeOffPayAmt"
        textAlign="center"
      />

      <DividerComponent width={"100%"} />

      <View style={styles.bottomContainer}>
        <TextComponent
          content="homeLowerchargeOffDue"
          color="colorTheme.homeLowChargeOffPay"
          fontFamily="fontBrand.homeLowerchargeOffDue"
          fontWeight="700"
          style={styles.chargeOffPastDueTextStyle}
        />

        <View flexDirection={"row"} style={{ alignSelf: "center", gap: 20 }}>
          {state.chargeOffData.slice(0, 3).map((item, index) => (
            <View
              style={{
                marginRight:
                  state.chargeOffData.length > 1 && index !== 2 ? 30 : 0,
                marginTop: 10,
              }}
              key={index}
            >
              <TextComponent
                content={"homeLowerchargeOffPayment"}
                additionalContent={`${index + 1}`}
                color="colorTheme.homeLowerchargeOffPayment"
                fontFamily="fontBrand.homeLowerchargeOffPayment"
                style={styles.chargeOffPayment}
              />
              <TextComponent
                content={`$${item.balanceAmount.toFixed(2)}`}
                color="colorTheme.homeLowChargeOffPayAmt"
                fontWeight="700"
                fontFamily="fontBrand.homeLowerchargeOffPaymentAmt"
                style={styles.chargeOffPayment}
              />
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

export default HomeLowerchargeOff;
