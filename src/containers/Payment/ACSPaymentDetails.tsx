import { View } from "native-base";
import React, { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { MISSED_PAYMENTDETAILS } from "../../store/actions/payment/types";
import { thousandFormatter } from "../../utils/validator";
import styles from "../styles/ACSPaymentDetailsStyle";
import TextComponent from "../../containers/Screens/CustomComponents/TextComponent";
import HeadertitleComponent from "./Components/HeaderTitleComponent";
import DividerComponent from "./Components/DividerComponent";
import { Dimensions } from "react-native";
import { OutstandingPayment } from "./Utils/Payment_Types";

const ACSPaymentDetails: React.FC = () => {
  const { t } = useTranslation();
  const [missedPaymentData, setMissedPaymentData] = useState<
    OutstandingPayment[]
  >([]);
  const { width } = Dimensions.get("window");

  const dispatch = useDispatch();
  const { homeReducer, paymentReducer } = useSelector((state: any) => state);

  const formatThousand = useCallback((value: number): string => {
    return thousandFormatter(value.toFixed(2));
  }, []);

  useEffect(() => {
    const filterMissedPayments = () => {
      const isDelinquent =
        homeReducer?.storedHomeData?.accountHeader?.customerLoanStatusData
          ?.delinquency;
      const outstandingPayments =
        paymentReducer?.paymentdetails?.outstandingPayments || [];

      //TODO : for isDelinquent accounts there is no outstandingPayments retuned shoule we supposed to use totalCurrentAmountDue ?
      const filteredData = outstandingPayments.filter(
        (item: any) => item.loanStatusCode === (isDelinquent ? "R" : "C")
      );

      setMissedPaymentData(filteredData);

      const currentMissedPaymentDetails =
        paymentReducer?.missedPaymentDetails || [];

      const isSame =
        JSON.stringify(currentMissedPaymentDetails) ===
        JSON.stringify(filteredData);

      if (!isSame) {
        dispatch({
          type: MISSED_PAYMENTDETAILS,
          payload: { missedPaymentDetails: filteredData },
        });
      }
    };

    filterMissedPayments();
  }, [
    homeReducer?.storedHomeData?.accountHeader?.customerLoanStatusData
      ?.delinquency,
    paymentReducer?.paymentdetails?.outstandingPayments,
    paymentReducer?.missedPaymentDetails,
    dispatch,
  ]);

  return (
    <View style={styles.mainViewStyle}>
      <View style={styles.mainBody}>
        <HeadertitleComponent showBackBtn={false} title="makePayment" />

        <View
          style={styles.mainContainer}
          backgroundColor="colorTheme.paymentChargeOffDetailsBG"
        >
          {/* First Row */}
          <View style={styles.rowStyle}>
            <View style={styles.titleStyle}>
              <TextComponent
                content={t("fullPayment")}
                style={styles.textStyle}
                fontWeight="700"
                fontFamily="fontBrand.paymentDetailsSubTitle"
                color="colorTheme.paymentDetailsTextSubTitle"
              />
            </View>
            <View style={styles.dataStyle}>
              <TextComponent
                content={`$ ${formatThousand(
                  paymentReducer?.paymentdetails?.totalBalanceAmount || 0
                )}`}
                style={styles.dataTextStyle}
                fontFamily="fontBrand.paymentDetailsSubData"
                color="colorTheme.paymentDetailsValue"
              />
            </View>
          </View>

          {/* Second Row */}
          <View style={styles.missedStyle}>
            <TextComponent
              content={"acsDetailsMiss"}
              style={styles.textStyle}
              fontWeight="700"
              fontFamily="fontBrand.paymentDetailsSubTitle"
              color="colorTheme.paymentChargeOffMiss"
            />
          </View>

          {/* Missed Payments List */}
          {missedPaymentData.slice(0, 3).map((payment, index) => (
            <View
              key={`${payment.paymentNumber}-${index}`}
              style={styles.rowStyle}
            >
              <View style={styles.titleStyle}>
                <TextComponent
                  content={`${t("acsDetailsPay")} ${index + 1}`}
                  style={styles.textStyle}
                  fontFamily="fontBrand.paymentDetailsSubTitle"
                  color="colorTheme.paymentChargeOffPayments"
                  fontWeight="700"
                />
              </View>
              <View style={styles.dataStyle}>
                <TextComponent
                  content={`$ ${payment.balanceAmount.toFixed(2)}`}
                  style={styles.dataTextStyle}
                  fontFamily="fontBrand.paymentDetailsSubData"
                  color="colorTheme.paymentDetailsValue"
                />
              </View>
            </View>
          ))}
        </View>
        <DividerComponent width={width - 25} />
      </View>
    </View>
  );
};

export default ACSPaymentDetails;
