import React, { useState, useEffect } from "react";
import { Text, View } from "native-base";
import { withTranslation, useTranslation } from "react-i18next";
import { Dimensions } from "react-native";
import { useSelector } from "react-redux";
import Moment from "moment";
import styles from "../styles/paymentDetailsStyle";
import { thousandFormatterMethod } from "./Utils/Payment_Utils";
import HeadertitleComponent from "./Components/HeaderTitleComponent";
import DividerComponent from "./Components/DividerComponent";

interface PaymentTopProps {
  t?: (key: string) => string;
}

const { height, width } = Dimensions.get("window");
const PaymentTop: React.FC<PaymentTopProps> = () => {
  const { t } = useTranslation();
  const paymentReducer = useSelector((state: any) => state.paymentReducer);
  const [state, setState] = useState({
    nextView: false,
    dueDate: "",
    MinimumYear: "",
    MinimumMonth: "",
    MinimumDay: "",
    MaximumYear: "",
    MaximumMonth: "",
    MaximumDay: "",
  });

  useEffect(() => {
    const fullMinDate = paymentReducer.paymentdetails.achEffectiveDate;
    const MinYear = Moment(fullMinDate).format("YYYY");
    const MinMonth = Moment(fullMinDate).format("MM");
    const MinDay = Moment(fullMinDate).format("DD");

    const fullMaxDate = paymentReducer.paymentdetails.loanDueDate;
    const MaxYear = Moment(fullMaxDate).format("YYYY");
    const MaxMonth = Moment(fullMaxDate).format("MM");
    const MaxDay = Moment(fullMaxDate).format("DD");

    const achDate = Moment([MinYear, MinMonth, MinDay]);
    const loanDate = Moment([MaxYear, MaxMonth, MaxDay]);

    if (
      loanDate.diff(achDate, "days") === 0 ||
      (Number(MinDay) >= Number(MaxDay) && Number(MinMonth) >= Number(MaxMonth))
    ) {
      setState((prev) => ({
        ...prev,
        dueDate: Moment(fullMinDate).format("MM/DD/YYYY"),
        MinimumYear: MinYear,
        MinimumMonth: MinMonth,
        MinimumDay: MinDay,
        MaximumYear: MaxYear,
        MaximumMonth: MaxMonth,
        MaximumDay: MaxDay,
      }));
    } else if (paymentReducer.paymentdetails.loanDueDate) {
      setState((prev) => ({
        ...prev,
        dueDate: Moment(fullMaxDate).format("MM/DD/YYYY"),
        MinimumYear: MinYear,
        MinimumMonth: MinMonth,
        MinimumDay: MinDay,
        MaximumYear: MaxYear,
        MaximumMonth: MaxMonth,
        MaximumDay: MaxDay,
      }));
    }
  }, [paymentReducer.paymentdetails]);

  const hasPendingPayments =
    paymentReducer.paymentdetails.totalPendingACHAmount +
      paymentReducer.paymentdetails.totalPendingCardAmount >
    0;

  const contentHeight = hasPendingPayments ? height / 8 : height / 12;

  return (
    <View style={styles.mainViewStyle}>
      <View style={styles.mainBody}>
        <HeadertitleComponent showBackBtn={false} title="makePayment" />

        <View
          style={{
            backgroundColor: "transparent",
            width: width - 25,
            height: contentHeight,
            flexDirection: "row",
          }}
        >
          <View style={styles.titleBodyStyle}>
            <Text
              color="colorTheme.paymentDetailsTextSubTitle"
              style={styles.titleStyle}
              fontFamily="fontBrand.paymentDetailsSubTitle"
              fontWeight="700"
              fontStyle="normal"
              textTransform="uppercase"
            >
              {t("nextPayment")}
            </Text>
            <Text
              color="colorTheme.paymentDetailsTextSubTitle"
              style={styles.titleStyle}
              fontFamily="fontBrand.paymentDetailsSubTitle"
              fontWeight="700"
              fontStyle="normal"
              textTransform="uppercase"
            >
              {t("fullPayment")}:
            </Text>
            {hasPendingPayments && (
              <Text
                color="colorTheme.paymentDetailsTextSubTitle"
                style={styles.titleStyle}
                fontFamily="fontBrand.paymentDetailsSubTitle"
                fontWeight="700"
                fontStyle="normal"
                textTransform="uppercase"
              >
                {t("pendingPayment")}
              </Text>
            )}
          </View>

          <View style={styles.dataBodyStyle}>
            {/* Next Payment Row */}
            <View
              style={{
                flexDirection: "row",
                justifyContent: "flex-start",
                alignItems: "center",
              }}
            >
              <View>
                <Text
                  style={styles.APIdataStyle}
                  fontFamily="fontBrand.paymentDetailsSubData"
                  fontWeight="400"
                  fontStyle="normal"
                >
                  $
                  {thousandFormatterMethod(
                    paymentReducer.paymentdetails.totalCurrentAmountDue.toFixed(
                      2
                    )
                  )}{" "}
                </Text>
              </View>
              <View style={{ paddingTop: 2 }}>
                <Text
                  style={styles.dataStyle}
                  fontFamily="fontBrand.paymentDetailsSubDataTest"
                  fontWeight="700"
                  fontStyle="italic"
                >
                  {t("onNext")} {state.dueDate}
                </Text>
              </View>
            </View>

            {/* Full Payment Row */}
            <View
              style={{
                flexDirection: "row",
                justifyContent: "flex-start",
                alignItems: "center",
              }}
            >
              <View>
                <Text
                  style={styles.APIdataStyle}
                  fontFamily="fontBrand.paymentDetailsSubData"
                  fontWeight="400"
                  fontStyle="normal"
                >
                  $
                  {thousandFormatterMethod(
                    paymentReducer.paymentdetails.totalBalanceAmount.toFixed(2)
                  )}{" "}
                </Text>
              </View>
              <View style={{ paddingTop: 2 }}>
                <Text
                  style={styles.dataStyle}
                  fontFamily="fontBrand.paymentDetailsSubDataTest"
                  fontWeight="700"
                  fontStyle="italic"
                >
                  {t("asOf")} {state.dueDate}
                </Text>
              </View>
            </View>

            {/* Pending Payment Row */}
            {hasPendingPayments && (
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "flex-start",
                  alignItems: "center",
                }}
              >
                <View>
                  <Text
                    style={styles.APIdataStyle}
                    fontFamily="fontBrand.paymentDetailsSubData"
                    fontWeight="400"
                    fontStyle="normal"
                  >
                    $
                    {thousandFormatterMethod(
                      (
                        paymentReducer.paymentdetails.totalPendingACHAmount +
                        paymentReducer.paymentdetails.totalPendingCardAmount
                      ).toFixed(2)
                    )}{" "}
                  </Text>
                </View>
              </View>
            )}
          </View>
        </View>
        <DividerComponent />
      </View>
    </View>
  );
};

export default withTranslation()(PaymentTop);
