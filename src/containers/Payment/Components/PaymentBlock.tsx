import React from "react";
import { TouchableOpacity, Image, TextInput } from "react-native";
import { HStack, Stack, Text, View } from "native-base";
import DividerComponent from "./DividerComponent";
import { thousandFormatterMethod } from "../Utils/Payment_Utils";
import { useTranslation } from "react-i18next";

interface PaymentBlockProps {
  title: string;
  value: string;
  isExpanded: boolean;
  showMinPay?: boolean;
  minPayValue: string;
  onClose?: () => void;
  onChange: (v: string) => void;
  onValidate: () => void;
  assets: any;
  styles: any;
}

const PaymentBlock = ({
  title,
  value,
  isExpanded,
  showMinPay = true,
  minPayValue,
  onClose,
  onChange,
  onValidate,
  assets,
  styles,
}: PaymentBlockProps) => {
  const { t } = useTranslation();

  const formattedValue = thousandFormatterMethod(
    parseFloat(value || "0").toFixed(2)
  );

  // Collapsed View
  if (!isExpanded) {
    return (
      <>
        <HStack
          justifyContent="space-between"
          alignItems="center"
          marginLeft={4}
          mt={3}
        >
          <Text style={styles.paymentTitle}>{title}</Text>
          <Text style={styles.formattedPaymentValue}>${formattedValue}</Text>
        </HStack>
        <DividerComponent opacity={0.5} />
      </>
    );
  }

  // Expanded View
  return (
    <HStack mt={3} justifyContent="space-between" alignItems="center">
      <HStack mx={-1} mt={1}>
        {!!onClose && (
          <TouchableOpacity onPress={onClose}>
            <Image source={assets.RedX} style={styles.redXImage} />
          </TouchableOpacity>
        )}

        <Stack>
          <Text style={styles.paymentTitle}>{title}</Text>

          {showMinPay && (
            <View>
              <Text style={styles.minimumPayTextStyle}> {t("MinimumPay")}</Text>
              <Text style={styles.minimumPayValue}>${minPayValue}</Text>
            </View>
          )}
        </Stack>
      </HStack>

      <View style={styles.schedulePaymentTextInputView}>
        <Image source={assets.PlusGreen} style={styles.plusGreenImage} />

        <View style={styles.amountInputContainer}>
          {(Number(value) > 0 || value !== "") && (
            <Text style={styles.dollarSign}>$</Text>
          )}

          <TextInput
            style={styles.inputStyle1}
            value={value}
            placeholder="$ 0.00"
            placeholderTextColor="#A0A0A0"
            keyboardType="numeric"
            clearButtonMode="always"
            onChangeText={(text) => {
              onChange(text.replace(/[^0-9.]/g, ""));
            }}
            onBlur={onValidate}
            onSubmitEditing={onValidate}
          />
        </View>
      </View>
    </HStack>
  );
};

export default PaymentBlock;
