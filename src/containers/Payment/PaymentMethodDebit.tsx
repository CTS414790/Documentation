import React, { useContext, useEffect, useState } from "react";
import { Text, View } from "native-base";
import { Image } from "react-native";
import styles from "../styles/paymentMethodDebitStyle";
import { ImageContext } from "../../containers/context/context";

import {
  maskedAccountNumberValidator,
  validBillingAddress,
  validBillingZip,
  validCardCvv,
  validCardHolderName,
  validCardNumber,
  validCity,
} from "../../utils/validator";
import MonthData from "../data/ACSDebitCalenderMonth";
import StateData from "../data/ACSDebitUSStates";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Moment from "moment";
import { DynamicAlert } from "../../components/Alert";
import { STORE_DEBITDETAILS } from "../../store/actions/payment/types";

import ContinueAndCancelLayout from "./Components/ContinueAndCancelLayout";
import CustomSelectComponent from "../../containers/Screens/CustomComponents/CustomSelectComponent";
import CustomTextInput from "../../containers/Screens/CustomComponents/CustomTextInput";
import { usePaymentHandler } from "./CustomHooks/usePaymentHandler";

interface SelectItem {
  label: string;
  value: string;
}

type DebitCardProps = {
  parentCallback: (val: boolean) => void;
};
const PaymentMethodDebit: React.FC<DebitCardProps> = ({ parentCallback }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const debitCardDetails = useSelector(
    (state: any) => state.paymentReducer.debitDetails
  );
  const { handleDebitSummary, handleAmountDropDownView } = usePaymentHandler();

  const imageData = useContext(ImageContext);

  const [isFormValid, setIsFormValid] = useState(false);
  const [isDebitValid, setIsDebitValid] = useState(false);
  const [yearOptions, setYearOptions] = useState<SelectItem[]>([]);
  const [debitDetails, setDebitDetails] = useState({
    debitCardNo: "",
    cardHoldername: "",
    debitBillingAddress: "",
    debitCvv: "",
    debitCity: "",
    debitState: "",
    debitExpMon: "",
    debitExpYr: "",
    debitZipCode: "",
    maskedDebitNumber: "",
  });

  const [isReady, setIsReady] = useState(false);
  const [isSecondReady, setIsSecondReady] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsReady(true), 100); // short delay
    setTimeout(() => setIsSecondReady(true), 300); // short delay
  }, []);

  useEffect(() => {
    if (debitCardDetails !== "") {
      setDebitDetails(debitCardDetails);
    }

    const currentYear = new Date().getFullYear();
    const lastYear = currentYear + 50;

    const years: SelectItem[] = Array.from(
      { length: lastYear - currentYear + 1 },
      (_, i) => {
        const y = (currentYear + i).toString();
        return { label: y, value: y };
      }
    );

    setYearOptions(years);
  }, []);

  const payMethod = () => parentCallback(true);

  const ValidateForm = () => {
    const date = new Date();
    const check = Moment(date, "MM/YYYY");
    const month = check.format("MM");
    const year = check.format("YYYY");

    setIsFormValid(false);

    if (!validCardNumber(debitDetails.debitCardNo)) {
      setDebitDetails({ ...debitDetails, debitCardNo: "" });
      DynamicAlert("", t("AlertMessages.debitcard"));
      return;
    }

    if (!validCardCvv(debitDetails.debitCvv)) {
      setDebitDetails({ ...debitDetails, debitCvv: "" });
      DynamicAlert("", t("AlertMessages.cardCVV"));
      return;
    }

    if (!validCardHolderName(debitDetails.cardHoldername)) {
      setDebitDetails({ ...debitDetails, cardHoldername: "" });
      DynamicAlert("", t("AlertMessages.personName"));
      return;
    }

    if (!validBillingAddress(debitDetails.debitBillingAddress)) {
      setDebitDetails({ ...debitDetails, debitBillingAddress: "" });
      DynamicAlert("", t("AlertMessages.billingAddress"));
      return;
    }

    if (!validCity(debitDetails.debitCity)) {
      setDebitDetails({ ...debitDetails, debitCity: "" });
      DynamicAlert("", t("AlertMessages.city"));
      return;
    }

    if (!debitDetails.debitState) {
      setDebitDetails({ ...debitDetails, debitState: "" });
      DynamicAlert("", t("AlertMessages.state"));
      return;
    }

    if (!debitDetails.debitExpMon || !debitDetails.debitExpYr) {
      DynamicAlert("", t("AlertMessages.expirationDate"));
      return;
    }

    if (debitDetails.debitExpYr === year && month > debitDetails.debitExpMon) {
      setDebitDetails({ ...debitDetails, debitExpMon: "", debitExpYr: "" });
      DynamicAlert("", t("AlertMessages.inValidMonth"));
      return;
    }

    if (!validBillingZip(debitDetails.debitZipCode)) {
      setDebitDetails({ ...debitDetails, debitZipCode: "" });
      DynamicAlert("", t("AlertMessages.billingZip"));
      return;
    }

    setIsFormValid(true);
  };

  const debitDataSave = async () => {
    ValidateForm();
    const maskedDebitNumber = await maskedAccountNumberValidator(
      debitDetails.debitCardNo
    );
    setDebitDetails({ ...debitDetails, maskedDebitNumber });

    if (isFormValid) {
      handleDebitSummary();
      handleAmountDropDownView();
      dispatch({
        type: STORE_DEBITDETAILS,
        payload: { storeDebitDetails: debitDetails },
      });
    }
  };

  const handleCardHolderNameChange = async (val: string) => {
    setDebitDetails({ ...debitDetails, cardHoldername: val });
  };

  const validateDebitForm = () => {
    if (
      debitDetails.debitCardNo !== "" &&
      debitDetails.debitCvv !== "" &&
      debitDetails.cardHoldername !== "" &&
      debitDetails.debitBillingAddress !== "" &&
      debitDetails.debitCity !== "" &&
      debitDetails.debitState !== "" &&
      debitDetails.debitExpMon !== "" &&
      debitDetails.debitExpYr !== "" &&
      debitDetails.debitZipCode !== "" &&
      debitDetails.debitZipCode.length >= 5
    ) {
      setIsDebitValid(true);
      return;
    }
    setIsDebitValid(false);
  };

  useEffect(() => {
    validateDebitForm();
  }, [debitDetails]);

  return (
    <View style={styles.mainContainer}>
      <View style={styles.debitCardMainView}>
        <Image
          source={imageData.assets.DebitPaymentMethod}
          alt="photo"
          style={styles.debitImg_style}
        />

        <CustomTextInput
          label="debitNum"
          paddingTop={4}
          value={debitDetails.debitCardNo}
          onChangeText={(text) =>
            setDebitDetails({ ...debitDetails, debitCardNo: text })
          }
          keyboardType="number-pad"
          maxlength={19}
        />

        <CustomTextInput
          label="debitName"
          paddingTop={4}
          value={debitDetails.cardHoldername}
          onChangeText={(e) => handleCardHolderNameChange(e)}
          maxlength={20}
        />

        <View
          style={{
            flexDirection: "row",
            flex: 1,
          }}
        >
          <View style={{ flex: 0.3 }}>
            <CustomTextInput
              label="debitCVV"
              paddingTop={4}
              keyboardType="number-pad"
              value={debitDetails.debitCvv}
              onChangeText={(text) =>
                setDebitDetails({ ...debitDetails, debitCvv: text })
              }
              maxlength={4}
            />
          </View>

          <View style={{ flex: 0.1 }}></View>

          <View
            style={{
              flex: 0.6,
            }}
          >
            <Text color="colorTheme.paymentTypeExpandText1" pt={4}>
              {t("debitExp")}
            </Text>

            <View style={{ flexDirection: "row" }}>
              <CustomSelectComponent
                uniqueKey="MonthSelectKey"
                widthRatio={0.19}
                selectedValue={debitDetails?.debitExpMon}
                onValueChange={(itemValue: string) =>
                  setDebitDetails((prev) => ({
                    ...prev,
                    debitExpMon: itemValue,
                  }))
                }
                items={MonthData}
              />

              {imageData?.assets?.DebitSlash && (
                <Image
                  source={imageData.assets.DebitSlash}
                  alt="slash"
                  style={{
                    marginLeft: 5,
                    marginRight: 5,
                    width: 10,
                    resizeMode: "contain",
                  }}
                />
              )}

              {isReady && (
                <CustomSelectComponent
                  uniqueKey="YearSelectKey"
                  widthRatio={0.26}
                  selectedValue={debitDetails?.debitExpYr}
                  onValueChange={(itemValue: string) =>
                    setDebitDetails((prev) => ({
                      ...prev,
                      debitExpYr: itemValue,
                    }))
                  }
                  items={yearOptions}
                />
              )}
            </View>
          </View>
        </View>

        {/* debit card Billing Address START  */}

        <CustomTextInput
          label="debitAddress"
          paddingTop={4}
          value={debitDetails.debitBillingAddress}
          onChangeText={(text) =>
            setDebitDetails({
              ...debitDetails,
              debitBillingAddress: text,
            })
          }
          maxlength={100}
        />

        {/* debit card Billing Address END  */}

        {/* debit city state start  */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "flex-start",
            alignItems: "flex-start",
            flex: 1,
          }}
        >
          <View style={{ flex: 0.6, marginRight: 10 }}>
            <CustomTextInput
              label="debitCity"
              paddingTop={4}
              value={debitDetails.debitCity}
              onChangeText={(text) =>
                setDebitDetails({
                  ...debitDetails,
                  debitCity: text,
                })
              }
              maxlength={100}
            />
          </View>

          <View style={{ flex: 0.4 }}>
            <Text color="colorTheme.paymentTypeExpandText1" pt={4}>
              {t("debitState")}
            </Text>
            {isSecondReady && (
              <CustomSelectComponent
                uniqueKey="StateSelectKey"
                widthValue="100%"
                widthRatio={0.35}
                selectedValue={debitDetails.debitState}
                onValueChange={(itemValue: string) =>
                  setDebitDetails({
                    ...debitDetails,
                    debitState: itemValue,
                  })
                }
                items={StateData}
              />
            )}
          </View>
        </View>
        {/* debit city state end  */}

        <View
          style={{
            justifyContent: "flex-start",
            alignItems: "flex-start",
            width: "59%",
          }}
        >
          <CustomTextInput
            label="debitZip"
            paddingTop={4}
            value={debitDetails.debitZipCode}
            onChangeText={(text) =>
              setDebitDetails({
                ...debitDetails,
                debitZipCode: text,
              })
            }
            maxlength={5}
          />
        </View>
      </View>
      {/* Debit Billing Zip END  */}

      <ContinueAndCancelLayout
        onPressContinue={debitDataSave}
        onPressCancel={payMethod}
        isContinueDisabled={!isDebitValid}
      />
    </View>
  );
};

export default PaymentMethodDebit;
