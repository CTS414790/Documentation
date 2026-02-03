import Moment from "moment";
import { View } from "native-base";
import React, { FC, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import styles from "../styles/homeComponentStyle";
import TextComponent from "./CustomComponents/TextComponent";

interface HomeLowerProps {
  dataParenttoChild: number;
  dataHometoLower: number;
}

interface PaymentInfo {
  loanStatusCode: string;
  pmtDueDate: string;
  paymentDueAmount: number;
  pmtApplNo: number;
}

const HomeLower: FC<HomeLowerProps> = ({
  dataParenttoChild,
  dataHometoLower,
}) => {
  const [state, setState] = useState({
    boxDate: "",
    boxAmount: "0.00",
    circleLowerValue: [] as PaymentInfo[],
    circleLength: 0,
    option: 0,
    counter: 0,
  });

  const homeData = useSelector(
    (state: any) => state.homeReducer.storedHomeData
  );

  useEffect(() => {
    if (homeData?.currentFullScheduleInfo) {
      // Find the first payment with status "N"
      const nextPayment = homeData.currentFullScheduleInfo.find(
        (i: PaymentInfo) => i.loanStatusCode === "N"
      );

      if (nextPayment) {
        setState((prev) => ({
          ...prev,
          boxDate: nextPayment.pmtDueDate,
          boxAmount: nextPayment.paymentDueAmount.toFixed(2),
        }));
      }

      // Calculate payment counts
      const circleLowerValue = homeData.currentFullScheduleInfo;
      const circleLength = circleLowerValue.length;
      const option = circleLowerValue.filter(
        (i: PaymentInfo) => i.pmtApplNo > 0
      ).length;

      setState((prev) => ({
        ...prev,
        circleLowerValue,
        circleLength,
        option,
        counter: option,
      }));
    }
  }, [homeData]);

  return (
    <View flex={1}>
      {/* Top Section */}
      <View style={styles.topContainer}>
        <View style={styles.textContainer}>
          <TextComponent
            content="repaymentMiddleStartText"
            color="colorTheme.homeSchPay"
            style={styles.scheduleTextStyleBold}
            fontFamily="fontBrand.homeLowerTitle"
          />
          <TextComponent
            content="repaymentMiddleEndText"
            color="colorTheme.homeSchPay"
            style={styles.scheduleTextStyleBold}
            fontFamily="fontBrand.homeLowerTitle"
          />
        </View>

        <View style={styles.scheduleContainer}>
          <TextComponent
            content={dataHometoLower.toString()}
            color="colorTheme.homePayCount"
            fontFamily="fontBrand.homeLowerCountBox1"
            style={styles.scheduleTextStyleBold}
          />
          <TextComponent
            content="of"
            color="colorTheme.homePayCount"
            fontFamily="fontBrand.homeLowerCountBox2"
            style={styles.scheduleTextStyle}
          />
          <TextComponent
            content={dataParenttoChild.toString()}
            color="colorTheme.homePayCount"
            fontFamily="fontBrand.homeLowerCountBox3"
            style={styles.scheduleTextStyleBold}
          />
        </View>
      </View>

      {/* Bottom Section */}
      <View style={styles.bottomContainer}>
        <View>
          <TextComponent
            content="homeAmount"
            color="colorTheme.loginSubTitle"
            fontFamily="fontBrand.homeLowerSubTitle1"
            fontWeight="500"
            fontSize={15}
            textAlign="left"
          />
          <TextComponent
            content={`$${state.boxAmount}`}
            color="colorTheme.loanDeatilsPaidAmt"
            fontWeight={700}
            fontFamily="fontBrand.homeLowerAmount"
          />
        </View>

        <View style={styles.divider} />

        <View>
          <TextComponent
            content="repaymentDue"
            color="colorTheme.loginSubTitle"
            fontFamily="fontBrand.homeLowerSubTitle1"
            fontWeight="500"
            textAlign="left"
            fontSize={15}
          />
          <TextComponent
            content={Moment(state.boxDate).format("MMM. DD, YYYY")}
            color="colorTheme.loanDeatilsPaidAmt"
            fontWeight={700}
            fontFamily="fontBrand.homeLowerDueDate"
          />
        </View>
      </View>
    </View>
  );
};

export default HomeLower;
