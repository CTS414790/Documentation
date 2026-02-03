import React, { useState, useEffect, useContext } from "react";
import { Dimensions, Image, Platform, TouchableOpacity } from "react-native";
import { Text, View } from "native-base";
import Moment from "moment";
import { withTranslation, useTranslation } from "react-i18next";
import DatePicker from "react-native-date-picker";

import { widthPercentageToDP } from "react-native-responsive-screen";
import { useDispatch, useSelector } from "react-redux";

import { ImageContext } from "../../containers/context/context";
import * as PaymentServices from "../../services/PaymentServices";
import {
  PAYMENT_DETAILS,
  RESET_REVIEWFLAG,
  TRANSACTION_DATE,
} from "../../store/actions/payment/types";
import { STORED_TOKEN } from "../../store/actions/token/types";

import { dateValidate } from "../../utils/dateValidator";
import styles from "../styles/paymentDateStyle";
import * as paymentConsts from "./Utils/PaymentConstants";
import { IS_FAST_FUND, IS_HELP_FULL, IS_LEVEL_UP } from "../../utils/AppUtils";
import ContinueAndCancelLayout from "./Components/ContinueAndCancelLayout";
import PaymentTitle from "./Components/PaymentTitle";
import { usePaymentHandler } from "./CustomHooks/usePaymentHandler";

const { width } = Dimensions.get("window");

const PaymentDate = () => {
  const { t } = useTranslation();
  const imageData = useContext(ImageContext).assets;
  const dispatch = useDispatch();

  const {
    handlePaymentCallBack,
    handlePaymentReviewStatus,
    handlePaymentPlusReviewStatus,
    paymentGlobalState,
  } = usePaymentHandler();
  const {
    paymentDateStatusCallback,
    paymentDateStatusPlusCallback,
    paymentDateStatusPayOffCallBack,
  } = paymentGlobalState;
  const paymentReducer = useSelector((state: any) => state.paymentReducer);
  const tokenReducer = useSelector((state: any) => state.tokenReducer);
  const homeReducer = useSelector((state: any) => state.homeReducer);

  const [state, setState] = useState({
    paymentDateView: true,
    selectedDate: "",
    selectedPlusDate: "",
    MinimumYear: "",
    MinimumMonth: "",
    MinimumDay: "",
    MaximumYear: "",
    MaximumMonth: "",
    MaximumDay: "",
    sameDayflag: false,
    payLoanDescFlag: false,
    minDescCount: 0,
    calender: false,
  });

  const updateToken = (token: string) =>
    dispatch({ type: STORED_TOKEN, payload: { token } });
  const updatePaymentData = (storedPaymentData: any) =>
    dispatch({ type: PAYMENT_DETAILS, payload: { storedPaymentData } });
  const updateTransactionDate = (getTransactionDate: string) =>
    dispatch({ type: TRANSACTION_DATE, payload: { getTransactionDate } });
  const resetPayoffPaymentPage = (resetReviewFlag: boolean) =>
    dispatch({ type: RESET_REVIEWFLAG, payload: { resetReviewFlag } });

  const payMethod = () => {
    setState((prev) => ({
      ...prev,
      paymentDateView: !prev.paymentDateView,
      calender: prev.paymentDateView,
    }));
  };

  const calenderView = () => {
    if (!state.sameDayflag) {
      setState((prev) => ({
        ...prev,
        calender: true,
      }));
    }
  };

  const hideDatePicker = () => {
    setState((prev) => ({
      ...prev,
      calender: false,
    }));
  };

  const dateValidationFromProps = async () => {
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
      (Number(MinDay) >= Number(MaxDay) &&
        Number(MinMonth) >= Number(MaxMonth) &&
        Number(MinYear) >= Number(MaxYear))
    ) {
      setState((prev) => ({
        ...prev,
        selectedDate: Moment(fullMinDate).format(),
        selectedPlusDate: Moment(fullMinDate).format(
          paymentConsts.DATE_FORMAT_MDY,
        ),
        calender: false,
        sameDayflag: true,
        MinimumYear: MinYear,
        MinimumMonth: MinMonth,
        MinimumDay: MinDay,
        MaximumYear: MinYear,
        MaximumMonth: MinMonth,
        MaximumDay: MinDay,
      }));
      updateTransactionDate(fullMinDate);
    } else if (paymentReducer.paymentdetails.loanDueDate) {
      setState((prev) => ({
        ...prev,
        selectedDate: Moment(fullMinDate).format(paymentConsts.DATE_FORMAT_MDY),
        selectedPlusDate: Moment(fullMaxDate).format(
          paymentConsts.DATE_FORMAT_MDY,
        ),
        calender: false,
        sameDayflag: false,
        MinimumYear: MinYear,
        MinimumMonth: MinMonth,
        MinimumDay: MinDay,
        MaximumYear: MaxYear,
        MaximumMonth: MaxMonth,
        MaximumDay: MaxDay,
      }));

      if (paymentReducer.resetReviewFlag === true) {
        resetPayoffPaymentPage(false);
        onDateSelectionAPICall(fullMinDate);
      }
      updateTransactionDate(fullMinDate);
    }

    if (paymentReducer.paymentdetails.pendingACHTransactions) {
      for (
        let i = 0;
        i < paymentReducer.paymentdetails.pendingACHTransactions.length;
        i++
      ) {
        if (
          paymentReducer.paymentdetails.pendingACHTransactions[i]
            .tranStausCode === "S" &&
          Number(MinDay) >= Number(MaxDay) &&
          Number(MinMonth) >= Number(MaxMonth)
        ) {
          setState((prev) => ({
            ...prev,
            selectedDate: Moment(fullMinDate).format(
              paymentConsts.DATE_FORMAT_MDY,
            ),
            selectedPlusDate: Moment(fullMinDate).format(
              paymentConsts.DATE_FORMAT_MDY,
            ),
            calender: false,
            sameDayflag: true,
            MinimumYear: MinYear,
            MinimumMonth: MinMonth,
            MinimumDay: MinDay,
            MaximumYear: MinYear,
            MaximumMonth: MinMonth,
            MaximumDay: MinDay,
          }));
          await updateTransactionDate(fullMinDate);
        } else {
          setState((prev) => ({
            ...prev,
            selectedDate: Moment(fullMinDate).format(
              paymentConsts.DATE_FORMAT_MDY,
            ),
            selectedPlusDate: Moment(fullMaxDate).format(
              paymentConsts.DATE_FORMAT_MDY,
            ),
            calender: false,
            sameDayflag: false,
            MinimumYear: MaxYear,
            MinimumMonth: MaxMonth,
            MinimumDay: MaxDay,
            MaximumYear: MaxYear,
            MaximumMonth: MaxMonth,
            MaximumDay: MaxDay,
          }));
          await updateTransactionDate(fullMinDate);
        }
      }
    }

    if (homeReducer.storedHomeData.currentFullScheduleInfo) {
      let maxDescCount =
        homeReducer.storedHomeData.currentFullScheduleInfo.length;
      let minDescCount = 0;

      homeReducer.storedHomeData.currentFullScheduleInfo.forEach((item) => {
        if (item.pmtApplNo > 0) {
          minDescCount = item.paymentNumber;
        }
      });

      setState((prev) => ({
        ...prev,
        minDescCount,
        payLoanDescFlag: maxDescCount === minDescCount + 1,
      }));
    }
  };

  const onChange = async (value: Date) => {
    const achDate = paymentReducer.paymentdetails.achEffectiveDate;
    const achMonth = Moment(achDate).format("MM");
    const achDay = Moment(achDate).format("DD");
    const selectedMonthValue = Moment(value).format("MM");
    const selectedDateValue = Moment(value).format("DD");

    const date = await dateValidate(
      "A",
      paymentReducer.paymentdetails.holidayDates,
      value,
    );

    if (date === paymentConsts.WEEKEND || date === paymentConsts.HOLIDAY) {
      setState((prev) => ({
        ...prev,
        selectedDate: "",
        calender: false,
      }));
    } else {
      setState((prev) => ({
        ...prev,
        selectedDate: Moment(value).format(paymentConsts.DATE_FORMAT_MDY),
        calender: false,
      }));

      if (paymentDateStatusPayOffCallBack) {
        if (
          Platform.OS === "ios" &&
          Number(achMonth) >= Number(selectedMonthValue) &&
          Number(achDay) >= Number(selectedDateValue)
        ) {
          setState((prev) => ({
            ...prev,
            selectedDate: Moment(achDate).format(paymentConsts.DATE_FORMAT_MDY),
            calender: false,
          }));
          await updateTransactionDate(
            Moment(achDate).format(paymentConsts.DATE_FORMAT_YMD),
          );
          onDateSelectionAPICall(achDate);
        } else {
          await updateTransactionDate(
            Moment(value).format(paymentConsts.DATE_FORMAT_YMD),
          );
          onDateSelectionAPICall(
            Moment(value).format(paymentConsts.DATE_FORMAT_YMD),
          );
        }
      }
    }
  };

  const onDateSelectionAPICall = async (date: string) => {
    const paymentData = await PaymentServices.getPayment(
      tokenReducer.token,
      "A",
      date,
      false,
    );
    if (paymentData.data) {
      await updatePaymentData(paymentData.data);
      await updateToken(paymentData.data.tokenToUse);
    }
  };

  const resetMethod = async () => {
    handlePaymentCallBack();
  };

  const dateContinueBtn = () => {
    if (paymentDateStatusPlusCallback) {
      updateTransactionDate(paymentReducer.paymentdetails.loanDueDate);
      handlePaymentPlusReviewStatus(true);
    } else {
      handlePaymentReviewStatus(true);
    }
  };

  useEffect(() => {
    dateValidationFromProps();
  }, []);

  return (
    <View style={{ alignItems: "center", justifyContent: "center", flex: 1 }}>
      <View style={styles.mainBody}>
        <PaymentTitle
          displayText="paymentDate"
          isInActive={!paymentDateStatusCallback}
          titleIndex={3}
        />

        {!paymentDateStatusCallback ? (
          <>
            <TouchableOpacity onPress={payMethod}>
              <View
                style={styles.payDateMainView}
                backgroundColor="colorTheme.paymentDateInactiveBoxBG"
                opacity={IS_HELP_FULL ? 1 : IS_LEVEL_UP ? 1 : 0.5}
              >
                <View style={styles.payFormStyle}>
                  <Text
                    color="colorTheme.paymentDateInactiveBoxText"
                    fontFamily="fontBrand.paymentDatePay"
                    fontStyle="normal"
                    fontWeight="400"
                    fontSize={18}
                    opacity={IS_LEVEL_UP ? 0.5 : 1}
                  >
                    {t("datePay")}
                  </Text>
                </View>
                <Text
                  color="colorTheme.paymentDateInactiveBoxText"
                  style={{
                    fontSize: 18,
                    paddingRight: widthPercentageToDP("23%"),
                  }}
                  fontFamily="fontBrand.paymentDateInactiveData"
                  fontStyle="normal"
                  fontWeight="400"
                  opacity={IS_LEVEL_UP ? 0.5 : 1}
                >
                  {t("dateFormat")}
                </Text>
                <View style={{ width: width * 0.08 }}>
                  <Image
                    source={imageData.DateCalInactive}
                    alt="photo"
                    style={{
                      height: 24,
                      width: 22,
                      opacity: IS_LEVEL_UP ? 0.5 : 1,
                    }}
                  />
                </View>
              </View>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <View style={styles.methodLowerText}>
              <View style={styles.lowerText}>
                {paymentDateStatusPlusCallback && (
                  <Text
                    fontStyle="normal"
                    fontFamily="fontBrand.paymentDateDescPay"
                    fontWeight="400"
                    color="colorTheme.paymentTypeExpandText1"
                    style={{ fontSize: 13 }}
                  >
                    {t("dateDescPayPlus")} {state.selectedPlusDate}.
                  </Text>
                )}

                {paymentDateStatusPayOffCallBack &&
                  paymentReducer.paymentdetails.totalPendingACHAmount === 0 &&
                  paymentReducer.paymentdetails.achEffectiveDate !==
                    paymentReducer.paymentdetails.loanDueDate && (
                    <Text
                      fontStyle="normal"
                      fontFamily="fontBrand.paymentDateDescPay"
                      fontWeight="500"
                      color="colorTheme.paymentTypeExpandText1"
                      style={{ fontSize: 13 }}
                    >
                      {t("dateDescPayOff1")}{" "}
                      {Moment(
                        paymentReducer.paymentdetails.achEffectiveDate,
                      ).format(paymentConsts.DATE_FORMAT_MDY)}{" "}
                      {t("dateDescPayOff2")}
                    </Text>
                  )}

                {paymentReducer.paymentdetails.totalPendingACHAmount > 0 &&
                  paymentDateStatusPayOffCallBack && (
                    <Text
                      fontStyle="italic"
                      fontFamily="fontBrand.paymentDateDescPay"
                      fontWeight="500"
                      color="colorTheme.paymentTypeExpandText1"
                      style={{ fontSize: 13 }}
                    >
                      {t("datePendingDescPayOff")}
                    </Text>
                  )}

                {paymentReducer.paymentdetails.achEffectiveDate ===
                  paymentReducer.paymentdetails.loanDueDate &&
                  paymentDateStatusPayOffCallBack &&
                  !state.payLoanDescFlag && (
                    <Text
                      fontStyle="normal"
                      fontFamily="fontBrand.paymentDateDescPay"
                      fontWeight="500"
                      color="colorTheme.paymentTypeExpandText1"
                      style={{ fontSize: 13 }}
                    >
                      {t("achDueDateSamePayOff")}{" "}
                      {Moment(
                        paymentReducer.paymentdetails.achEffectiveDate,
                      ).format(paymentConsts.DATE_FORMAT_MDY)}{" "}
                      {t("achDueDateSamePayOff1")}{" "}
                      {Moment(
                        paymentReducer.paymentdetails.achEffectiveDate,
                      ).format(paymentConsts.DATE_FORMAT_MDY)}{" "}
                      {t("achDueDateSamePayOff2")}
                    </Text>
                  )}

                {paymentReducer.paymentdetails.achEffectiveDate ===
                  paymentReducer.paymentdetails.loanDueDate &&
                  paymentDateStatusPayOffCallBack &&
                  state.payLoanDescFlag && (
                    <Text
                      fontStyle="italic"
                      fontFamily="fontBrand.paymentDateDescPay"
                      fontWeight="500"
                      color="colorTheme.paymentTypeExpandText1"
                      style={{ fontSize: 13 }}
                    >
                      {t("achDueSameDateFinalPay1")}{" "}
                      {Moment(paymentReducer.paymentdetails.loanDueDate).format(
                        paymentConsts.DATE_FORMAT_MDY,
                      )}
                      {t("achDueSameDateFinalPay2")}
                    </Text>
                  )}
              </View>
              <View style={styles.headingMethod}></View>
            </View>

            <View
              style={styles.selectPayFormView}
              backgroundColor="transparent"
            >
              <TouchableOpacity onPress={calenderView}>
                <View style={styles.topSection}>
                  <View style={{ width: width * 0.1 }}>
                    {!paymentDateStatusPlusCallback && (
                      <DatePicker
                        modal
                        title={null}
                        open={state.calender}
                        date={
                          new Date(
                            paymentReducer.paymentdetails.achEffectiveDate,
                          )
                        }
                        mode="date"
                        minimumDate={
                          new Date(
                            Number(state.MinimumYear),
                            Number(state.MinimumMonth) - 1,
                            Number(state.MinimumDay),
                          )
                        }
                        maximumDate={
                          new Date(
                            Number(state.MaximumYear),
                            Number(state.MaximumMonth) - 1,
                            Number(state.MaximumDay),
                          )
                        }
                        onConfirm={onChange}
                        onCancel={hideDatePicker}
                        locale="en"
                      />
                    )}
                  </View>
                  <View
                    style={styles.payDateMainView}
                    backgroundColor="colorTheme.paymentDateactiveBoxBG"
                  >
                    <Text
                      color="colorTheme.paymentDateactiveBoxText"
                      style={{
                        fontSize: 18,
                        paddingLeft: 10,
                      }}
                      fontFamily="fontBrand.paymentDateInactiveData"
                      fontStyle="normal"
                      fontWeight="700"
                    >
                      {!paymentDateStatusPlusCallback
                        ? state.selectedDate
                        : state.selectedPlusDate}
                    </Text>
                    <View style={{ width: width * 0.08 }}>
                      <Image
                        source={
                          !paymentDateStatusPlusCallback
                            ? imageData.DateCalActive
                            : IS_FAST_FUND || IS_HELP_FULL
                              ? imageData.DateCalActive
                              : imageData.DateCalInactive
                        }
                        alt="photo"
                        style={{
                          height: 28,
                          width: 26,
                          opacity: IS_LEVEL_UP ? 0.5 : 1,
                        }}
                      />
                    </View>
                  </View>
                </View>
              </TouchableOpacity>

              <ContinueAndCancelLayout
                onPressContinue={dateContinueBtn}
                onPressCancel={resetMethod}
                isContinueDisabled={!state.selectedDate}
              />
            </View>
          </>
        )}
      </View>
    </View>
  );
};

export default withTranslation()(PaymentDate);
