import React, { useContext, useState, useEffect, FC } from "react";
import { Box, Image, Text, View } from "native-base";
import { useTranslation } from "react-i18next";
import { Dimensions, ImageBackground, Platform } from "react-native";
import { useSelector } from "react-redux";
import moment from "moment";
import { ImageContext } from "../../containers/context/context";

import styles from "../styles/loanScheduleListViewStyles";
import {
  IS_FAST_FUND,
  IS_HELP_FULL,
  IS_LEVEL_UP,
  IS_MAX_LEND,
} from "../../utils/AppUtils";

interface LoanScheduleState {
  delinquency: boolean;
  paidOff: boolean;
  imageStatus: "iconImage" | "collapsed";
}

const currentDate = new Date();

const LoanScheduleListView: FC = () => {
  const { t } = useTranslation();
  const { assets: imageData } = useContext(ImageContext);
  const [state, setState] = useState<LoanScheduleState>({
    delinquency: false,
    paidOff: false,
    imageStatus: "iconImage",
  });

  const { homeReducer } = useSelector((state: any) => state);
  const currentFullScheduleInfo =
    homeReducer.storedHomeData.currentFullScheduleInfo;
  const windowHeight = Dimensions.get("window").height;
  const customerLoanStatusData =
    homeReducer?.storedHomeData?.accountHeader?.customerLoanStatusData;
  useEffect(() => {
    if (customerLoanStatusData?.delinquency) {
      setState((prev) => ({ ...prev, delinquency: true }));
    }
    if (customerLoanStatusData?.paidOff) {
      setState((prev) => ({ ...prev, paidOff: true }));
    }
  }, [homeReducer.storedHomeData]);

  const getBoxBackground = (loanStatusCode: string) => {
    if (IS_MAX_LEND) return "#13231b";
    if (IS_FAST_FUND) {
      if (loanStatusCode === "D" || loanStatusCode === "P") return "#1F4F5E7C";
      if (loanStatusCode === "N") return "#1F4F5E";
      if (loanStatusCode === "C" || loanStatusCode === "R")
        return "colorTheme.loanSchChargeOffRed";
      return "lightgray";
    }
    if (IS_HELP_FULL) {
      if (loanStatusCode === "D") return "#1F4F5E7C";
      if (loanStatusCode === "N") return "#004262";
      return "transparent";
    }
    if (loanStatusCode === "D" || loanStatusCode === "P")
      return "colorTheme.loanSchListBG";
    if (loanStatusCode === "N") return IS_LEVEL_UP ? "#2A6C6F" : "#1e4547";
    if (loanStatusCode === "C" || loanStatusCode === "R")
      return "colorTheme.loanSchChargeOffRed";
    return "transparent";
  };

  const getBoxBorder = (loanStatusCode: string) => {
    if (IS_MAX_LEND || IS_LEVEL_UP) {
      return loanStatusCode === "N" ? 2 : 0;
    }
    return 0;
  };

  const getBoxBorderColor = (loanStatusCode: string) => {
    if (IS_MAX_LEND && loanStatusCode === "N") return "#f89c00";
    if (IS_LEVEL_UP && loanStatusCode === "N") return "#85f2a0";
    return null;
  };

  const getBoxHeight = () => {
    if (Platform.OS === "android") {
      return IS_HELP_FULL ? windowHeight * 0.088 : windowHeight * 0.084;
    }
    return windowHeight * 0.1;
  };

  const getNumberIcon = (details: any, index: number) => {
    if (
      (details.pmtApplNo > 0 &&
        !details.missedPayment &&
        (details.loanStatusCode === "D" || details.loanStatusCode === "P")) ||
      customerLoanStatusData?.paidOff
    ) {
      return (
        <ImageBackground
          source={imageData.PaidNoNum}
          style={styles.numberImageStyle}
        >
          <Text color="colorTheme.loanSchPaidNum" style={styles.paidNumberText}>
            {index + 1}
          </Text>
        </ImageBackground>
      );
    }

    if (details.missedPayment && details.pmtApplNo > 0) {
      if (IS_LEVEL_UP) {
        return (
          <View style={styles.loanScheduleListContainer}>
            <View
              backgroundColor={
                details.loanStatusCode === "N"
                  ? "colorTheme.loanSchListBox"
                  : "transparent"
              }
              borderColor="#f03d39"
              style={styles.missedPaymentBox}
            >
              <Text
                color={
                  details.loanStatusCode === "N"
                    ? "colorTheme.loanSchNum"
                    : "#f03d39"
                }
                style={styles.maxlendMissedText}
              >
                {index + 1}
              </Text>
            </View>
          </View>
        );
      } else {
        return (
          <View style={styles.loanScheduleListContainer}>
            <Image
              source={require("../../images/SLCImages/LoanScheduleIconTray/filled_box.png")}
              alt="photo"
              style={styles.numberImageStyle}
            />
            <View style={styles.numberContainer}>
              <Text style={styles.maxlendMissedText}>{index + 1}</Text>
            </View>
          </View>
        );
      }
    }

    // Regular number display
    if (IS_LEVEL_UP) {
      return (
        <View style={styles.regularNumberContainer}>
          <View
            backgroundColor={
              details.loanStatusCode === "N"
                ? "colorTheme.loanSchListBox"
                : "transparent"
            }
            borderColor="colorTheme.loanSchListBorder"
            style={styles.regularNumberBox}
          >
            <Text
              color={
                details.loanStatusCode === "N"
                  ? "colorTheme.loanSchNum"
                  : "colorTheme.loanSchListBorder"
              }
              style={styles.regularNumberText}
            >
              {index + 1}
            </Text>
          </View>
        </View>
      );
    } else if (IS_MAX_LEND) {
      return (
        <ImageBackground
          source={
            details.loanStatusCode === "N"
              ? require("../../images/SLCImages/LoanScheduleIconTray/red_outlined_box.png")
              : require("../../images/SLCImages/LoanScheduleIconTray/outlined_box.png")
          }
          resizeMode="contain"
          style={styles.maxlendRegularImage}
        >
          <Text
            color={
              details.loanStatusCode === "N" ? "#fff" : "colorTheme.loanSchNum"
            }
            style={styles.maxlendRegularText}
          >
            {index + 1}
          </Text>
        </ImageBackground>
      );
    } else if (IS_HELP_FULL) {
      return (
        <ImageBackground
          source={
            details.loanStatusCode === "D" ||
            details.loanStatusCode === "P" ||
            details.loanStatusCode === "N"
              ? require("../../images/HelpFulLendingImages/LoanScheduleIcon/count_Box.png")
              : require("../../images/HelpFulLendingImages/LoanScheduleIcon/Empt_count_Box.png")
          }
          resizeMode="contain"
          style={styles.helpfulRegularImage}
        >
          <Text
            color={
              details.loanStatusCode === "N"
                ? "colorTheme.loanSchNum"
                : "colorTheme.loanSchListNextNum"
            }
            style={styles.helpfulRegularText}
          >
            {index + 1}
          </Text>
        </ImageBackground>
      );
    } else {
      return (
        <ImageBackground
          source={
            details.loanStatusCode === "D" ||
            details.loanStatusCode === "P" ||
            details.loanStatusCode === "N"
              ? require("../../images/FastFundImages/LoanScheduleIcon/count_Box.png")
              : require("../../images/FastFundImages/LoanScheduleIcon/Empt_count_Box.png")
          }
          resizeMode="contain"
          style={styles.defaultRegularImage}
        >
          <Text
            color={
              details.loanStatusCode === "N"
                ? "colorTheme.loanSchNum"
                : "colorTheme.loanSchListNextNum"
            }
            style={styles.defaultRegularText}
          >
            {index + 1}
          </Text>
        </ImageBackground>
      );
    }
  };

  const getDueDateIcon = (details: any) => {
    if (
      (details.pmtApplNo > 0 || customerLoanStatusData?.paidOff) &&
      moment(details.pmtDueDate).format("MM/DD/YYYY") >
        moment(currentDate).format("MM/DD/YYYY") &&
      !details.missedPayment &&
      details.loanStatusCode !== "D" &&
      details.loanStatusCode !== "P"
    ) {
      return IS_MAX_LEND ? (
        <Image
          source={require("../../images/SLCImages/Payment/Payschedule_due_date_icon.png")}
          style={styles.calenderIconImageStyle}
          alt="photo"
        />
      ) : (
        <Image
          source={
            !IS_LEVEL_UP && details.loanStatusCode !== "N"
              ? require("../../images/FastFundImages/LoanScheduleIcon/dark_key_due_date_icon.png")
              : (IS_HELP_FULL || IS_FAST_FUND) && details.loanStatusCode === "N"
              ? require("../../images/SLCImages/Payment/Payschedule_due_date_white_icon.png")
              : IS_LEVEL_UP
              ? require("../../images/LUFImages/LoanScheduleIconTray/white_key_due_date_icon.png")
              : require("../../images/SLCImages/Payment/Payschedule_due_date_icon.png")
          }
          style={styles.calenderIconImageStyle}
          alt="photo"
        />
      );
    }

    if (
      details.loanStatusCode === "N" ||
      details.loanStatusCode === "R" ||
      details.loanStatusCode === "C"
    ) {
      return (
        <Image
          source={
            (IS_HELP_FULL || IS_FAST_FUND) &&
            (details.loanStatusCode === "N" ||
              details.loanStatusCode === "C" ||
              details.loanStatusCode === "R")
              ? require("../../images/SLCImages/Payment/Payschedule_due_date_white_icon.png")
              : IS_LEVEL_UP
              ? require("../../images/LUFImages/LoanScheduleIconTray/white_key_due_date_icon.png")
              : require("../../images/SLCImages/Payment/Payschedule_due_date_icon.png")
          }
          style={styles.calenderIconImageStyle}
          alt="photo"
        />
      );
    }

    return IS_MAX_LEND ? (
      <Image
        source={require("../../images/SLCImages/Payment/Payschedule_due_date_icon.png")}
        style={styles.calenderIconImageStyle}
        alt="photo"
      />
    ) : (
      <Image
        source={
          !IS_LEVEL_UP && details.loanStatusCode !== "N"
            ? require("../../images/HelpFulLendingImages/LoanScheduleIcon/dark_key_due_date_icon.png")
            : IS_LEVEL_UP
            ? require("../../images/LUFImages/LoanScheduleIconTray/white_key_due_date_icon.png")
            : require("../../images/SLCImages/Payment/Payschedule_due_date_icon.png")
        }
        style={styles.calenderIconImageStyle}
        alt="photo"
      />
    );
  };

  const getPrincipalBalanceIcon = (details: any) => {
    if (
      details.loanStatusCode === "D" ||
      details.loanStatusCode === "P" ||
      details.loanStatusCode === "R"
    ) {
      return IS_MAX_LEND || IS_HELP_FULL ? (
        <Image
          source={imageData.PrincipalBal}
          alt="photo"
          style={styles.calenderIconImageStyle}
        />
      ) : (
        <Image
          source={imageData.DarkPriBal}
          alt="photo"
          style={styles.calenderIconImageStyle}
        />
      );
    }

    return (IS_FAST_FUND || IS_HELP_FULL) &&
      (details.loanStatusCode === "N" ||
        details.loanStatusCode === "C" ||
        details.loanStatusCode === "R") ? (
      <Image
        source={imageData.DarkPriBal}
        alt="photo"
        style={styles.calenderIconImageStyle}
      />
    ) : (
      <Image
        source={imageData.PayscheduleBalance}
        alt="photo"
        style={styles.calenderIconImageStyle}
      />
    );
  };

  const getPaymentAmountIcon = (details: any) => {
    if (details.loanStatusCode === "D" || details.loanStatusCode === "P") {
      return IS_MAX_LEND ? (
        <Image
          source={imageData.loanSchedulePayment}
          style={styles.calenderIconImageStyle}
          alt="photo"
        />
      ) : (
        <Image
          source={imageData.DarkKeyPay}
          alt="photo"
          style={styles.calenderIconImageStyle}
        />
      );
    }

    return IS_MAX_LEND ? (
      <Image
        source={imageData.loanSchedulePayment}
        alt="photo"
        style={styles.calenderIconImageStyle}
      />
    ) : (IS_FAST_FUND || IS_HELP_FULL) &&
      (details.loanStatusCode === "N" ||
        details.loanStatusCode === "C" ||
        details.loanStatusCode === "R") ? (
      <Image
        source={imageData.DarkKeyPay}
        alt="photo"
        style={styles.calenderIconImageStyle}
      />
    ) : (
      <Image
        source={imageData.DarkKeyPay2}
        alt="photo"
        style={styles.calenderIconImageStyle}
      />
    );
  };

  const getInterestAccruedIcon = (details: any) => {
    if (details.loanStatusCode === "C" || details.loanStatusCode === "R")
      return null;

    if (
      details.loanStatusCode === "D" ||
      details.loanStatusCode === "P" ||
      (IS_HELP_FULL && details.loanStatusCode === "N")
    ) {
      return (
        <Image
          source={
            IS_FAST_FUND && details.loanStatusCode === "D"
              ? imageData.WhiteInterestAcc
              : imageData.InterestAcc
          }
          alt="photo"
          style={styles.calenderIconImageStyle}
        />
      );
    }

    if (
      (customerLoanStatusData?.chargeOff ||
        customerLoanStatusData?.delinquency) &&
      (details.loanStatusCode === "C" || details.loanStatusCode === "R")
    ) {
      return null;
    }

    return (
      <Image
        source={
          (IS_FAST_FUND && details.loanStatusCode) ||
          (IS_LEVEL_UP && details.loanStatusCode === "N")
            ? imageData.WhiteInterestAcc
            : imageData.GrayInterestAcc
        }
        alt="photo"
        style={styles.calenderIconImageStyle}
      />
    );
  };

  const renderLoanScheduleList = () => {
    return currentFullScheduleInfo.map((details: any, index: number) => {
      const isPaidOrActive =
        (details.pmtApplNo > 0 &&
          !details.missedPayment &&
          (details.loanStatusCode === "D" || details.loanStatusCode === "P")) ||
        homeReducer.storedHomeData.accountHeader.customerLoanStatusData.paidOff;

      const isNotChargedOrDelinquent = !(
        homeReducer.storedHomeData.accountHeader.customerLoanStatusData
          .chargeOff &&
        homeReducer.storedHomeData.accountHeader.customerLoanStatusData
          .delinquency
      );

      const isNotClosedOrRefinanced =
        details.loanStatusCode !== "C" && details.loanStatusCode !== "R";

      const showInterest =
        isPaidOrActive || (isNotChargedOrDelinquent && isNotClosedOrRefinanced);

      const isPastDue = details.pmtApplNo > 0 && details.missedPayment;

      if (details.pmtApplNo === 0 && customerLoanStatusData?.paidOff) {
        return <View key={index} marginBottom={180} />;
      }

      return (
        <Box
          key={index}
          borderWidth={getBoxBorder(details.loanStatusCode)}
          borderColor={getBoxBorderColor(details.loanStatusCode)}
          bg={getBoxBackground(details.loanStatusCode)}
          height={getBoxHeight()}
          opacity={
            details.loanStatusCode === "C" || details.loanStatusCode === "R"
              ? 0.8
              : 0.9
          }
          style={styles.boxContainerStyles}
        >
          <View flexDirection="row" justifyContent={"space-evenly"}>
            {getNumberIcon(details, index)}

            <View style={styles.firstColumnContainerStyle}>
              <View style={styles.secondColumnFlexend}>
                {getDueDateIcon(details)}
                <Text
                  color="colorTheme.loanScheduleText"
                  fontFamily="fontBrand.loanSchListData"
                  fontStyle="normal"
                  style={styles.dataTextStyle}
                >
                  {moment(details.pmtDueDate).format("MM/DD/YYYY")}
                </Text>
              </View>

              <View style={styles.secondColumnFlexend}>
                {getPrincipalBalanceIcon(details)}
                <Text
                  color="colorTheme.loanScheduleText"
                  style={styles.dataTextStyle}
                  fontFamily="fontBrand.loanSchListData"
                  fontStyle="normal"
                >
                  ${details.beginningBalance.toFixed(2)}
                </Text>
              </View>
            </View>

            <View style={styles.firstColumnContainerStyle}>
              <View style={styles.secondColumnFlexend}>
                {getPaymentAmountIcon(details)}
                <Text
                  color="colorTheme.loanScheduleText"
                  fontFamily="fontBrand.loanSchListData"
                  fontStyle="normal"
                  style={styles.dataTextStyle}
                >
                  ${details.paymentDueAmount.toFixed(2)}{" "}
                </Text>
              </View>

              <View style={styles.secondColumnFlexend}>
                {
                  <>
                    {details.loanStatusCode !== "C" &&
                      details.loanStatusCode !== "R" &&
                      getInterestAccruedIcon(details)}
                    <Text
                      color={"colorTheme.nextPayment"}
                      style={styles.dataTextStyle}
                      fontFamily={"fontBrand.loanSchListLast"}
                      fontStyle="normal"
                    >
                      {showInterest && `$${details.interestFees.toFixed(2)} `}
                      {isPastDue && ` ${t("loanScheduleListPast")} `}
                    </Text>
                  </>
                }
              </View>
            </View>
          </View>
        </Box>
      );
    });
  };

  if (!currentFullScheduleInfo) return null;

  return (
    <View marginTop={4} alignItems="center" flex={1}>
      {renderLoanScheduleList()}
      {currentFullScheduleInfo.paidOff === undefined &&
        currentFullScheduleInfo.length <= 2 && <View marginBottom={200} />}
    </View>
  );
};

export default LoanScheduleListView;
