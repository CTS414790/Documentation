import React, { useState, useEffect, useContext } from "react";
import { Dimensions, Platform, Image, TouchableOpacity } from "react-native";
import { Text, View } from "native-base";

import moment from "moment";
import * as PaymentServices from "../../services/PaymentServices";
import { dateValidate } from "../../utils/dateValidator";
import { DynamicAlert } from "../../components/Alert";
import { useDispatch, useSelector } from "react-redux";
import { ImageContext } from "../../containers/context/context";
import styles from "../styles/ACSPaymentDateStyle";
import { STORED_TOKEN } from "../../store/actions/token/types";

import {
  PAYMENT_DETAILS,
  TRANSACTION_DATE,
  MULTI_PAYMENTDATE,
} from "../../store/actions/payment/types";

import * as paymentConsts from "./Utils/PaymentConstants";
import { thousandFormatterMethod } from "./Utils/Payment_Utils";
import { IS_FAST_FUND, IS_HELP_FULL, IS_LEVEL_UP } from "../../utils/AppUtils";
import { useTranslation } from "react-i18next";
import DatePicker from "react-native-date-picker";
import PaymentTitle from "./Components/PaymentTitle";
import ContinueAndCancelLayout from "./Components/ContinueAndCancelLayout";
import PaymentDateBlock from "./Components/PaymentDateBlock";
import { usePaymentHandler } from "./CustomHooks/usePaymentHandler";

const { height, width } = Dimensions.get("window");

type ACSPaymentProps = {
  paymentDateView: boolean;
  selectDate: boolean;
  selectedDate: string;
  selectedPayment1Date: string;
  selectedPayment2Date: string;
  selectedPayment3Date: string;
  selectedDebitDate: Date;
  MinimumYear: string;
  MinimumMonth: string;
  MinimumDay: string;
  MaximumYear: string;
  MaximumMonth: string;
  MaximumDay: string;
};

const ACSPaymentDate = () => {
  const [state, setState] = useState<ACSPaymentProps>({
    paymentDateView: false,
    selectDate: false,
    selectedDate: "",
    selectedPayment1Date: "",
    selectedPayment2Date: "",
    selectedPayment3Date: "",
    selectedDebitDate: new Date(),
    MinimumYear: "",
    MinimumMonth: "",
    MinimumDay: "",
    MaximumYear: "",
    MaximumMonth: "",
    MaximumDay: "",
  });

  const { t } = useTranslation();
  const imageData = useContext(ImageContext);

  const [activeSlot, setActiveSlot] = useState<number>(1);
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  const dispatch = useDispatch();

  const {
    handleDateCancel,
    handleDebitMinReview,
    handleDebitPayReview,
    handleACHMinReview,
    handleACHMinMultiReview,
    handleACHPayoffReview,
    paymentGlobalState,
  } = usePaymentHandler();

  const {
    debitDateView,
    thirdDateStatus,
    achDateType,
    achMultiView,
    debitDateType,
    achDateView,
    achMinDateDesStaus,
  } = paymentGlobalState;

  const { tokenReducer, paymentReducer, homeReducer } = useSelector(
    (state: any) => state
  );
  const { token } = tokenReducer;
  const { multiViewTransactionDate, paymentdetails } = paymentReducer;
  const customerStatus =
    homeReducer.storedHomeData?.accountHeader?.customerLoanStatusData;

  const achEffectiveDate = paymentdetails.achEffectiveDate;
  const isPaymentDateNotActive = !debitDateView && !achDateView;

  const updateTransactionDate = (getTransactionDate: any) => {
    dispatch({ type: TRANSACTION_DATE, payload: { getTransactionDate } });
  };

  const updateMultiViewTransactionDate = (multiViewTransactionDate: any) => {
    dispatch({
      type: MULTI_PAYMENTDATE,
      payload: { multiViewTransactionDate },
    });
  };

  const updateState = (updates: Partial<ACSPaymentProps>) => {
    setState((prev) => ({ ...prev, ...updates }));
  };

  const payMethod = () => {
    updateState({
      //TODO: Need to understand what need to be opened on INactive UI click
      paymentDateView: !state.paymentDateView,
    });
  };

  const reviewDateEditClick = (multiViewTransactionDate: any) => {
    const mulTransLength = multiViewTransactionDate?.length;

    if (mulTransLength) {
      updateState({
        selectedPayment1Date: multiViewTransactionDate[0].date,
        ...(mulTransLength > 1 && {
          selectedPayment2Date: multiViewTransactionDate[1].date,
        }),
        ...(mulTransLength > 2 && {
          selectedPayment3Date: multiViewTransactionDate[2].date,
        }),
      });
    }
  };

  useEffect(() => {
    const initialize = () => {
      // Run review logic first
      reviewDateEditClick(multiViewTransactionDate);

      const fullMinDate = achEffectiveDate;
      const fullMaxDate = paymentReducer.paymentdetails?.loanDueDate || "";
      const outStandingPayment =
        paymentReducer.paymentdetails.outstandingPayments.filter(
          (item: any) => item.loanStatusCode === "N"
        );

      const minYear = moment(fullMinDate).format("YYYY");
      const minMonth = moment(fullMinDate).format("MM");
      const minDay = moment(fullMinDate).format("DD");

      const maxYear = moment(fullMaxDate).format("YYYY");
      const maxMonth = moment(fullMaxDate).format("MM");
      const maxDay = moment(fullMaxDate).format("DD");

      // Prepare new state object
      const newState: any = {
        selectedDate: moment(fullMinDate).format(paymentConsts.DATE_FORMAT_MDY),
        selectedPayment1Date: moment(fullMinDate).format(
          paymentConsts.DATE_FORMAT_MDY
        ),
        MinimumYear: minYear,
        MinimumMonth: minMonth,
        MinimumDay: minDay,
      };

      if (outStandingPayment.length > 0) {
        const dueDate = outStandingPayment[0].paymentDueDate;
        newState.MaximumYear = moment(dueDate).format("YYYY");
        newState.MaximumMonth = moment(dueDate).format("MM");
        newState.MaximumDay = moment(dueDate).format("DD");
      } else if (
        Number(minMonth) >= Number(maxMonth) &&
        Number(minYear) >= Number(maxYear)
      ) {
        const maximumDate = moment(fullMinDate).add(30, "day");
        newState.MaximumYear = moment(maximumDate).format("YYYY");
        newState.MaximumMonth = moment(maximumDate).format("MM");
        newState.MaximumDay = moment(maximumDate).format("DD");
      } else if (Number(minYear) > Number(maxYear)) {
        const maximumDate = moment(fullMinDate).add(30, "day");
        newState.MaximumYear = moment(maximumDate).format("YYYY");
        newState.MaximumMonth = moment(maximumDate).format("MM");
        newState.MaximumDay = moment(maximumDate).format("DD");
      } else {
        newState.MaximumYear = maxYear;
        newState.MaximumMonth = maxMonth;
        newState.MaximumDay = maxDay;
      }

      // Apply state once
      updateState({ ...newState });

      // Dispatch transaction date only once
      updateTransactionDate(fullMinDate);
    };

    initialize();
  }, []);

  const onChange = (value: Date) => {
    const achDate = achEffectiveDate;
    const achMonth = moment(achDate).format("MM");
    const achDay = moment(achDate).format("DD");
    const selectedMonthValue = moment(value).format("MM");
    const selectedDateValue = moment(value).format("DD");

    const date = dateValidate("A", paymentdetails.holidayDates, value);

    if (date === paymentConsts.WEEKEND || date === paymentConsts.HOLIDAY) {
      updateState({ selectedDate: "" });
    } else {
      if (achDateType === "payoff") {
        if (
          Platform.OS === "ios" &&
          Number(achMonth) >= Number(selectedMonthValue) &&
          Number(achDay) >= Number(selectedDateValue)
        ) {
          updateState({
            selectedDate: moment(achDate).format(paymentConsts.DATE_FORMAT_MDY),
          });

          updateTransactionDate(achDate);
          onDateSelectionAPICall(achDate);
        } else {
          updateState({
            selectedDate: moment(value).format(paymentConsts.DATE_FORMAT_MDY),
          });
          updateTransactionDate(
            moment(value).format(paymentConsts.DATE_FORMAT_YMD)
          );
          onDateSelectionAPICall(
            moment(value).format(paymentConsts.DATE_FORMAT_YMD)
          );
        }
      } else {
        updateState({
          selectedDate: moment(value).format(paymentConsts.DATE_FORMAT_MDY),
        });
        updateTransactionDate(
          moment(value).format(paymentConsts.DATE_FORMAT_YMD)
        );
      }
    }
  };

  const maxDate = () => {
    const maxDate = new Date(
      Number(state.MaximumYear),
      Number(state.MaximumMonth) - 1,
      Number(state.MaximumDay)
    );

    return maxDate;
  };

  const minDate = () => {
    const minDate = new Date(
      Number(state.MinimumYear),
      Number(state.MinimumMonth) - 1,
      Number(state.MinimumDay)
    );
    return minDate;
  };

  const getSafeMaxDate = () => {
    const min = getMinDateForView(activeSlot);
    const max = maxDate();

    if (max < min) {
      console.warn("⚠️ maxDate < minDate — normalizing maxDate");
      return min;
    }

    return max;
  };

  const getMinDateForView = (view: number) => {
    let globalMin = minDate();

    let baseDate = new Date(achEffectiveDate);

    if (view === 2 && state.selectedPayment1Date) {
      let nextDay = moment(
        state.selectedPayment1Date,
        paymentConsts.DATE_FORMAT_MDY
      )
        .add(1, "day")
        .toDate();
      if (baseDate < nextDay) globalMin = baseDate;
    }
    if (view === 3 && state.selectedPayment2Date) {
      let nextDay = moment(
        state.selectedPayment2Date,
        paymentConsts.DATE_FORMAT_MDY
      )
        .add(1, "day")
        .toDate();
      if (baseDate < nextDay) globalMin = baseDate;
    }

    return globalMin;
  };

  const getPickerDate = (slotVal?: number) => {
    const min = getMinDateForView(slotVal ?? activeSlot);
    const max = maxDate();

    let baseDate = new Date(achEffectiveDate);

    if (baseDate < min) baseDate = min;
    if (baseDate > max) baseDate = max;

    return baseDate;
  };

  const openPickerFor = (slot: number) => {
    if (slot === 2 && !state.selectedPayment1Date) {
      DynamicAlert("", "Please select Payment 1 date first");
      return;
    }
    if (slot === 3 && !state.selectedPayment2Date) {
      DynamicAlert("", "Please select Payment 2 date first");
      return;
    }

    setActiveSlot(slot);
    setIsPickerOpen(true);
  };

  const handlePaymentDateChange = (value: Date, view: number) => {
    const achDate = achEffectiveDate;
    const selectedMoment = moment(value);

    const isInvalidHoliday =
      dateValidate("A", paymentdetails.holidayDates, value) ===
        paymentConsts.WEEKEND ||
      dateValidate("A", paymentdetails.holidayDates, value) ===
        paymentConsts.HOLIDAY;

    // ❌ Holiday / weekend
    if (isInvalidHoliday) {
      updateState({
        ...(view === 1 && { selectedPayment1Date: "" }),
        ...(view === 2 && { selectedPayment2Date: "" }),
        ...(view === 3 && { selectedPayment3Date: "" }),
      });
      return;
    }

    // iOS ACH override
    const achMoment = moment(achDate);
    const isIOSACHOverride =
      Platform.OS === "ios" && selectedMoment.isSameOrBefore(achMoment);

    const valueToSet = isIOSACHOverride
      ? moment(achDate).format(paymentConsts.DATE_FORMAT_MDY)
      : selectedMoment.format(paymentConsts.DATE_FORMAT_MDY);

    //--------------------------------------------
    // Payment 1 — simplest
    //--------------------------------------------
    if (view === 1) {
      updateState({
        selectedPayment1Date: valueToSet,
        selectedPayment2Date: "",
        selectedPayment3Date: "",
      });
      return;
    }

    //--------------------------------------------
    // Payment 2
    //--------------------------------------------
    if (view === 2) {
      const p1Moment = moment(
        state.selectedPayment1Date,
        paymentConsts.DATE_FORMAT_MDY, // "MM/DD/YYYY"
        true // strict parsing
      );

      if (
        selectedMoment.isBefore(p1Moment, "day") ||
        selectedMoment.isSame(p1Moment, "day")
      ) {
        DynamicAlert("", paymentConsts.SAME_DAY_ERROR);
        updateState({ selectedPayment2Date: "" });
        return;
      }

      if (state.selectedPayment3Date) {
        const p3Moment = moment(
          state.selectedPayment3Date,
          paymentConsts.DATE_FORMAT_MDY,
          true
        );

        if (p3Moment && selectedMoment.isAfter(p3Moment, "day")) {
          DynamicAlert("", paymentConsts.SAME_DAY_ERROR);
          updateState({ selectedPayment2Date: "" });
          return;
        }
      }

      // valid Payment 2
      updateState({
        selectedPayment2Date: valueToSet,
        selectedPayment3Date: "",
      });

      return;
    }

    //--------------------------------------------
    // Payment 3
    //--------------------------------------------
    if (view === 3) {
      const p2Moment = moment(
        state.selectedPayment2Date,
        paymentConsts.DATE_FORMAT_MDY, // "MM/DD/YYYY"
        true // strict parsing
      );

      if (
        selectedMoment.isBefore(p2Moment, "day") ||
        selectedMoment.isSame(p2Moment, "day")
      ) {
        DynamicAlert("", paymentConsts.SAME_DAY_ERROR);
        updateState({ selectedPayment3Date: "" });
        return;
      }

      // valid Payment 3
      updateState({ selectedPayment3Date: valueToSet });

      return;
    }
  };

  const onDateSelectionAPICall = async (date: string) => {
    const paymentData = await PaymentServices.getPayment(
      token,
      "A",
      date,
      false
    );
    if (paymentData.data) {
      dispatch({ type: PAYMENT_DETAILS, payload: paymentData.data });
      dispatch({ type: STORED_TOKEN, payload: { token } });
    }
  };

  const resetMethod = () => {
    handleDateCancel();
  };

  const dateContinueBtn = () => {
    if (debitDateView) {
      const debitDate = new Date();
      updateTransactionDate(debitDate);
      if (debitDateType === paymentConsts.MINIMUM) {
        handleDebitMinReview();
      } else {
        handleDebitPayReview();
      }
    } else {
      if (achDateType === paymentConsts.MINIMUM) {
        if (achMultiView) {
          const multiDate = [
            {
              payment1: paymentConsts.PAYMENT_1,
              date: state.selectedPayment1Date,
            },
            {
              payment2: paymentConsts.PAYMENT_2,
              date: state.selectedPayment2Date,
            },
            {
              payment3: "Payment3",
              date: state.selectedPayment3Date,
            },
          ];
          updateMultiViewTransactionDate(multiDate);
          handleACHMinMultiReview();
        } else {
          handleACHMinReview();
        }
      } else {
        handleACHPayoffReview();
      }
    }
  };

  const renderHeaderText = () => (
    <PaymentTitle
      displayText="paymentDate"
      isInActive={isPaymentDateNotActive}
      titleIndex={3}
    />
  );

  const renderInactivePaymentDateUI = () => (
    <TouchableOpacity onPress={payMethod}>
      {renderHeaderText()}
      {/* Payment Date Collapse View START */}
      <View
        backgroundColor={"colorTheme.paymentTypeChargeOffInactiveSelectBGDate"}
        style={[
          {
            opacity: IS_FAST_FUND
              ? 0.5
              : IS_HELP_FULL
              ? 1
              : IS_LEVEL_UP
              ? 1
              : 0.7,
          },
          styles.inactivePayDateMainView,
        ]}
      >
        <Text
          color={"colorTheme.paymentChargeOffDateFormat"}
          opacity={IS_LEVEL_UP ? 0.5 : 1}
          style={{
            fontFamily: "fontBrand.paymentDateInactiveData",
            fontStyle: "normal",
            fontWeight: "700",

            fontSize: 18,
            paddingLeft: 10,
          }}
        >
          {t("dateFormat")}
        </Text>
        <View style={{ paddingRight: 15 }}>
          <Image
            source={imageData.assets.DateCalInactive}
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
  );

  const buildPaymentData = () => {
    if (customerStatus.chargeOff) {
      return paymentReducer.multiTransactionAmount
        .filter((item: any) => item.amount > 0)
        .map((item: any, i: number) => ({
          index: i + 1,
          label: `Payment${i + 1}`,
          amount: thousandFormatterMethod(parseFloat(item.amount).toFixed(2)),
          selectedDate: state[`selectedPayment${i + 1}Date`],
        }));
    }

    // Not chargeOff
    return paymentReducer.missedPaymentDetails.map((item: any, i: number) => ({
      index: i + 1,
      label: `Payment${i + 1}`,
      amount: thousandFormatterMethod(
        parseFloat(item.balanceAmount).toFixed(2)
      ),
      selectedDate: state[`selectedPayment${i + 1}Date`],
    }));
  };

  const renderACHMultiDateSelector = () => {
    const paymentList = buildPaymentData();

    return (
      <View style={styles.dateMultiView}>
        {paymentList.map((p: any) => (
          <PaymentDateBlock
            key={p.index}
            index={p.index}
            label={p.label}
            amount={p.amount}
            selectedDate={p.selectedDate}
            onOpenPicker={openPickerFor}
            imageData={imageData}
            styles={styles}
            t={t}
            paymentConsts={paymentConsts}
          />
        ))}

        {/* COMMON BLOCK EXCLUDED FROM LOOP */}
        <ContinueAndCancelLayout
          isContinueDisabled={
            state.selectedPayment1Date === "" ||
            state.selectedPayment2Date === "" ||
            (thirdDateStatus && state.selectedPayment3Date === "")
          }
          onPressCancel={resetMethod}
          onPressContinue={dateContinueBtn}
        />

        <DatePicker
          modal
          open={isPickerOpen}
          title={null}
          mode="date"
          date={getPickerDate()}
          minimumDate={getMinDateForView(activeSlot)}
          maximumDate={getSafeMaxDate()}
          onCancel={() => setIsPickerOpen(false)}
          onConfirm={(value) => {
            handlePaymentDateChange(value, activeSlot);
            setIsPickerOpen(false);
          }}
        />
      </View>
    );
  };

  const renderACHDateSelector = () => {
    return (
      <>
        {/* Pay Date Parent View START */}
        <View style={styles.selectPayFormView}>
          {/* PAY DATE section View START */}
          <View style={styles.topSection}>
            <View style={{ width: width * 0.1 }}>
              <DatePicker
                modal
                title={null}
                open={isPickerOpen}
                date={getPickerDate(1)}
                mode="date"
                minimumDate={minDate()}
                maximumDate={maxDate()}
                onConfirm={() => {
                  onChange;
                  setIsPickerOpen(false);
                }}
                onCancel={() => setIsPickerOpen(false)}
                locale="en"
              />
            </View>
            <TouchableOpacity
              onPress={() => {
                if (!debitDateView) {
                  setIsPickerOpen(true);
                }
              }}
            >
              <View
                style={styles.payDateMainView}
                backgroundColor="colorTheme.paymentDateactiveBoxBG"
              >
                <Text
                  color="colorTheme.paymentDateactiveBoxText"
                  style={{ fontSize: 18, paddingLeft: 8 }}
                  fontFamily="fontBrand.paymentDateInactiveData"
                  fontStyle="normal"
                  fontWeight="700"
                >
                  {!debitDateView
                    ? state.selectedDate
                    : moment(state.selectedDebitDate).format(
                        paymentConsts.DATE_FORMAT_MDY
                      )}
                </Text>
                <Image
                  source={imageData.assets.DateCalActive}
                  alt="photo"
                  style={{ height: 26, width: 25, marginRight: 8 }}
                />
              </View>
            </TouchableOpacity>
          </View>
          {/* PAY DATE section View END */}

          <ContinueAndCancelLayout
            isContinueDisabled={state.selectedDate === ""}
            onPressCancel={resetMethod}
            onPressContinue={dateContinueBtn}
          />
        </View>
      </>
    );
  };

  return (
    <View style={{ alignItems: "center", justifyContent: "center", flex: 1 }}>
      <View style={styles.mainBody}>
        {isPaymentDateNotActive && renderInactivePaymentDateUI()}

        {!isPaymentDateNotActive && (
          <>
            {renderHeaderText()}
            <View style={styles.methodLowerText}>
              <View style={styles.lowerText}>
                <Text
                  color="colorTheme.paymentTypeExpandText1"
                  fontFamily="fontBrand.paymentDateDescPay"
                  fontStyle="normal"
                  fontWeight="400"
                  fontSize={13}
                >
                  {debitDateView
                    ? t("debitcardDateDesc")
                    : achMinDateDesStaus
                    ? t("achPaymentDate")
                    : t("achPaymentDatePayOff")}
                </Text>
              </View>
            </View>

            {achMultiView
              ? renderACHMultiDateSelector()
              : renderACHDateSelector()}
          </>
        )}
      </View>
    </View>
  );
};

export default ACSPaymentDate;
