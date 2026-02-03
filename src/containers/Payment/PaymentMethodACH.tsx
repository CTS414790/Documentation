import React, { useEffect, useState, useContext } from "react";
import { Checkbox, Text, View } from "native-base";
import { Dimensions, Image, TouchableOpacity } from "react-native";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { DynamicAlert } from "../../components/Alert";
import { ImageContext } from "../../containers/context/context";

import {
  maskedMultipleAccountNumberValidator,
  validRouteNum,
} from "../../utils/validator";
import styles from "../styles/paymentMethodACHStyles";
import { USERADDED_ACCOUNTDETAILS } from "../../store/actions/payment/types";
import { IS_FAST_FUND, IS_HELP_FULL } from "../../utils/AppUtils";
import ContinueAndCancelLayout from "./Components/ContinueAndCancelLayout";
import CustomTextInput from "../../containers/Screens/CustomComponents/CustomTextInput";
import { usePaymentHandler } from "./CustomHooks/usePaymentHandler";
type Props = {
  goBackMethod: (value: boolean) => void;
};

const PaymentMethodACH: React.FC<Props> = ({ goBackMethod }) => {
  const { t } = useTranslation();
  const paymentDetails = useSelector(
    (state: any) => state.paymentReducer.paymentdetails
  );
  const dispatch = useDispatch();
  const [accountPayMode, setAccountPayMode] = useState(
    "+ USE A DIFFERENT CHECKING ACCOUNT"
  );
  const [isExistingPayment, setisExistingPayment] = useState(true);

  const [achAccountNumber, setAchAccountNumber] = useState("");
  const [achRoutingNumber, setAchRoutingNumber] = useState("");

  const [ACHRoutingNumberDisplay, setACHRoutingNumberDisplay] = useState("");
  const [ACHAccountNumberDisplay, setACHAccountNumberDisplay] = useState("");

  const [unmaskedACHRoutingNumber, setUnmaskedACHRoutingNumber] = useState("");
  const [unmaskedACHAccountNumber, setUnmaskedACHAccountNumber] = useState("");

  const [checkBoxStatus, setCheckBoxStatus] = useState(false);

  const { height, width } = Dimensions.get("window");
  const { assets } = useContext(ImageContext);

  const { handleACHSummary, handleAchAmountDropDownView } = usePaymentHandler();

  useEffect(() => {
    if (paymentDetails.canUseExistingBank) {
      const bankAccountsData = paymentDetails.bankAccounts;
      bankAccountsData.map(({ accountNumber, routingNumber }: any) => {
        setUnmaskedACHRoutingNumber(routingNumber);
        setUnmaskedACHAccountNumber(accountNumber);
        setisExistingPayment(true);
        setACHRoutingNumberDisplay(
          maskedMultipleAccountNumberValidator(routingNumber)
        );

        setACHAccountNumberDisplay(
          maskedMultipleAccountNumberValidator(accountNumber)
        );
      });
    } else {
      setAccountPayMode(
        "Your checking account on file is invalid. Please add a new account for payment."
      );
      setisExistingPayment(false);
    }
  }, []);

  const diffCheckingAccount = () => {
    if (isExistingPayment) {
      setAccountPayMode("- USE THE ACCOUNT ON FILE");
      setisExistingPayment(false);
      setAchAccountNumber("");
      setAchRoutingNumber("");
    } else {
      setAccountPayMode("+ USE DIFFERENT CHECKING ACCOUNT");
      setisExistingPayment(true);
    }
  };

  const ValidateForm = (): boolean => {
    if (isExistingPayment) return true;
    if (!validRouteNum(achRoutingNumber)) {
      DynamicAlert("", t("AlertMessages.routingNumber"));
      return false;
    }

    if (!achAccountNumber || achAccountNumber.length < 6) {
      DynamicAlert("", t("AlertMessages.accountNumAch"));
      return false;
    }

    return true;
  };

  const achDataSave = () => {
    const isValid = ValidateForm();

    if (!isValid) return;

    const userDetails = {
      routingNumber: isExistingPayment
        ? unmaskedACHRoutingNumber
        : achRoutingNumber,
      achAccountNumber: isExistingPayment
        ? unmaskedACHAccountNumber
        : achAccountNumber,
      futurePayment: checkBoxStatus,
    };

    handleACHSummary();
    handleAchAmountDropDownView();
    dispatch({
      type: USERADDED_ACCOUNTDETAILS,
      payload: { userAddedAccountDetails: userDetails },
    });
  };

  const checkClick = () => setCheckBoxStatus((prev) => !prev);

  const payMethod = () => goBackMethod(true);

  return (
    <View style={styles.mainContainer}>
      <Image
        source={assets.ACHPaymentMethod}
        alt="photo"
        style={{
          resizeMode: "stretch",
          width: width * 0.85,
          height: height * 0.16,
        }}
      />
      <View style={styles.mainBody}>
        {/* ACH View START  */}
        <View style={styles.achMainView}>
          <View style={styles.routingView}>
            <View>
              <CustomTextInput
                label="ABARouting"
                onChangeText={(text) => setAchRoutingNumber(text)}
                keyboardType="numeric"
                maxlength={9}
                value={
                  !isExistingPayment
                    ? achRoutingNumber
                    : ACHRoutingNumberDisplay
                }
                textInputStyles={[
                  styles.routeInputStyle,
                  {
                    color: IS_FAST_FUND || IS_HELP_FULL ? "#fff" : "#000",
                  },
                ]}
                textColor="colorTheme.paymentTypeExpandText1"
                textStyles={styles.subHeadingTextStyle}
                isEditable={!isExistingPayment}
              />
            </View>
            <View>
              <CustomTextInput
                label="CheckingAccount"
                onChangeText={(text) => setAchAccountNumber(text)}
                keyboardType="numeric"
                maxlength={15}
                value={
                  !isExistingPayment
                    ? achAccountNumber
                    : ACHAccountNumberDisplay
                }
                textInputStyles={[
                  styles.accountInputStyle,
                  {
                    color: IS_FAST_FUND || IS_HELP_FULL ? "#fff" : "#000",
                  },
                ]}
                textColor="colorTheme.paymentTypeExpandText1"
                textStyles={styles.subHeadingTextStyle}
                isEditable={!isExistingPayment}
              />
            </View>
          </View>

          {/* hyperlink text View START */}
          {paymentDetails.canUseExistingBank && (
            <TouchableOpacity onPress={() => diffCheckingAccount()}>
              <Text
                color="colorTheme.paymentTypeExpandText1"
                style={styles.underlineTextStyle}
              >
                {accountPayMode}
              </Text>
            </TouchableOpacity>
          )}
          {!paymentDetails.canUseExistingBank && (
            <Text
              style={styles.textStyle}
              color="colorTheme.paymentTypeExpandText1"
            >
              {accountPayMode}
            </Text>
          )}
          {/* hyperlink text View END */}

          {/* checkBox View START  */}
          <View style={styles.checkboxViewStyle}>
            <View
              style={{
                borderWidth: 1,
                borderColor:
                  IS_FAST_FUND && checkBoxStatus !== true
                    ? "#4d4d4d"
                    : "transparent",
              }}
            >
              <Checkbox
                colorScheme={
                  IS_FAST_FUND ? "orange" : IS_HELP_FULL ? "blue" : "green"
                }
                accessibilityLabel="checkbox"
                value={String(checkBoxStatus)}
                onChange={() => checkClick()}
                style={{
                  height: IS_FAST_FUND ? 15 : 20,
                  width: IS_FAST_FUND ? 15 : 20,
                }}
                opacity={IS_FAST_FUND && checkBoxStatus !== true ? 0 : 1}
              />
            </View>
            <View style={{ paddingLeft: 15 }}>
              <Text
                color="colorTheme.paymentTypeExpandText1"
                style={styles.futurePaymentTextStyle}
              >
                {t("futurePaymentAct")}
              </Text>
            </View>
          </View>
          {/* checkBox View END  */}
        </View>

        <ContinueAndCancelLayout
          onPressContinue={() => achDataSave()}
          onPressCancel={() => payMethod()}
          isContinueDisabled={
            isExistingPayment
              ? false
              : achAccountNumber !== "" && achRoutingNumber !== ""
              ? false
              : true
          }
        />
      </View>
    </View>
  );
};

export default PaymentMethodACH;
