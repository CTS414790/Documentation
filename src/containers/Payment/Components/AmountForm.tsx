import React, { useMemo, useContext, useState } from "react";
import { TouchableOpacity } from "react-native";
import { Stack, Text, View } from "native-base";
import { useTranslation } from "react-i18next";
import styles from "../../styles/amountFormStyles";
import { ImageContext } from "../../../containers/context/context";
import { useSelector } from "react-redux";
import { ACHPaymentChargeOffState } from "../Utils/Payment_Types";
import { thousandFormatterMethod } from "../Utils/Payment_Utils";
import { IS_LEVEL_UP } from "../../../utils/AppUtils";
import SelectOptionDropDown from "./SelectOptionDropDown";
import { usePaymentHandler } from "../CustomHooks/usePaymentHandler";

const AmountForm = () => {
  const { paymentReducer } = useSelector((state: any) => state);
  const { assets: imageData } = useContext(ImageContext);
  const { t } = useTranslation();

  const {
    handleMinPayFromDebit,
    handlePayoffDebitAmount,
    handlePayoffACHDebitAmount,
    handleMinPayFromACH,
    paymentGlobalState,
  } = usePaymentHandler();
  const { amountDropDownStatus } = paymentGlobalState;

  const [isModalOpen, setIsModalOpen] = useState(true);
  const openOtherAmount = () => {
    if (amountDropDownStatus === true) {
      handleMinPayFromDebit(true);
    } else {
      handleMinPayFromACH(true);
    }
  };

  const openPayoffLoan = () => {
    if (amountDropDownStatus === true) {
      handlePayoffDebitAmount(true);
    } else {
      handlePayoffACHDebitAmount(true);
    }
  };

  const expandOption = () => {
    setIsModalOpen((prev) => !prev);
  };

  const formattedTotalBalance = useMemo(
    () =>
      thousandFormatterMethod(
        paymentReducer.paymentdetails.totalBalanceAmount.toFixed(2)
      ),
    [paymentReducer.paymentdetails.totalBalanceAmount]
  );
  return (
    <View style={styles.AccordionStyle1}>
      <Stack mx={1} mb={2}>
        <Text
          fontWeight="400"
          fontFamily="fontBrand.paymentAmountExpandText"
          fontStyle="normal"
          color="colorTheme.paymentTypeExpandText1"
          style={styles.OptToText}
        >
          {t("OptToPayChargeOff")}
        </Text>
      </Stack>

      <SelectOptionDropDown
        isInActive={false}
        onDropdownPress={expandOption}
        showDivider={true}
        imageIcon={
          isModalOpen
            ? imageData.arrowUpIconChargeOffSelect
            : IS_LEVEL_UP
            ? imageData.dropdownWhiteIcon
            : imageData.DropDownOrange
        }
        textColor="colorTheme.paymentTypeChargeOffExpandText"
      />

      {isModalOpen && (
        <View
          backgroundColor="colorTheme.paymentTypeNextExpandBG"
          borderColor=" colorTheme.paymentChargeOffSelectBoxBorder"
        >
          <TouchableOpacity
            style={styles.minimumPaymentView}
            onPress={openOtherAmount}
          >
            <Text
              color="colorTheme.paymentTypeSelectList"
              style={styles.otherAmountText}
            >
              {t("OtherAmount")}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.touchableBoxView}
            onPress={openPayoffLoan}
          >
            <Text
              color="colorTheme.paymentTypeSelectList"
              style={styles.otherAmountText}
            >
              {t("PayOffMyLoan")}
            </Text>
            <Text
              color="colorTheme.paymentTypeSelectList"
              style={styles.otherAmountValueText}
            >
              ${formattedTotalBalance}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default AmountForm;
