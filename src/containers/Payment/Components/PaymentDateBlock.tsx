import React from "react";
import { Image, TouchableOpacity } from "react-native";
import { HStack, Text, View } from "native-base";

import * as paymentConsts from "../Utils/PaymentConstants";
import DividerComponent from "../Components/DividerComponent";
import styles from "../../styles/ACSPaymentDateStyle";

type PaymentDateBlockProps = {
  index: number;
  label: string;
  amount: string;
  selectedDate: string;
  onOpenPicker: (index: number) => void;
  imageData: any;
  paymentConsts: typeof paymentConsts;
  t: (key: string) => string;
};

const PaymentDateBlock = ({
  index,
  label,
  amount,
  selectedDate,
  onOpenPicker,
  imageData,
  paymentConsts,
  t,
}: PaymentDateBlockProps) => {
  return (
    <>
      <View style={styles.dateMultiView__block}>
        <HStack
          mb={3}
          justifyContent="space-between"
          width="100%"
          alignItems="center"
        >
          <Text
            fontSize={18}
            fontStyle="normal"
            color="colorTheme.paymentDateNumberText"
            alignSelf="flex-start"
            ml={4}
          >
            {t(label)}{" "}
          </Text>

          <Text
            fontSize={20}
            fontWeight="500"
            fontStyle="normal"
            fontFamily="fontBrand.paymentNum"
            color="colorTheme.paymentChargeOffMultiDateAmount"
            alignSelf="flex-end"
            mr={4}
          >
            ${amount}
          </Text>
        </HStack>

        <View style={styles.calenderMainViewStyle}>
          <TouchableOpacity onPress={() => onOpenPicker(index)}>
            <View
              style={styles.payDateMainView}
              backgroundColor="colorTheme.paymentDateactiveBoxBG"
            >
              <Text
                px={2}
                color="colorTheme.paymentDateactiveBoxText"
                fontSize={18}
                fontFamily="fontBrand.paymentDateInactiveData"
                fontStyle="normal"
                fontWeight="700"
              >
                {selectedDate === ""
                  ? paymentConsts.DATE_FORMAT_MDY
                  : selectedDate}
              </Text>

              <View pr={2}>
                <Image
                  source={imageData.assets.DateCalActive}
                  alt="calendar"
                  style={{ height: 28, width: 26 }}
                />
              </View>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <DividerComponent opacity={0.2} />
    </>
  );
};

export default PaymentDateBlock;
