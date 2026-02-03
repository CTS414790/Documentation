import React from "react";
import { ImageBackground } from "react-native";
import { Text, useTheme, View } from "native-base";
import { useTranslation } from "react-i18next";
import { paymentTitleStyles } from "../../styles/paymentTitleStyles";
import * as paymentConsts from "../Utils/PaymentConstants";
import { IS_FAST_FUND } from "../../../utils/AppUtils";

type PaymentTitleProps = {
  displayText: string;
  isInActive: boolean;
  titleIndex: number;
};

const PaymentTitle = ({
  isInActive,
  titleIndex,
  displayText,
}: PaymentTitleProps) => {
  const { t } = useTranslation();

  const theme = useTheme();
  const styles = paymentTitleStyles(theme);

  return (
    <View
      style={
        isInActive
          ? styles.inActiveMainViewContainer
          : styles.activeMainViewContainer
      }
    >
      {!IS_FAST_FUND ? (
        <View
          backgroundColor={
            isInActive ? "transparent" : "colorTheme.paymentMethodCancel"
          }
          style={
            isInActive
              ? styles.inActiveViewContainer
              : styles.activeViewContainer
          }
        >
          <Text
            color={
              isInActive
                ? "colorTheme.paymentMethodCirText"
                : "colorTheme.paymentMethodCirTextActive"
            }
            style={styles.titleIndexTextStyle}
          >
            {titleIndex}
          </Text>
        </View>
      ) : (
        <ImageBackground
          source={
            isInActive
              ? paymentConsts.ImageAssests.EMPTY_GREY_BOX_PATH
              : paymentConsts.ImageAssests.COUNT_BOX_PATH
          }
          resizeMode="contain"
          style={styles.imageIconStyle}
        >
          <Text
            color={
              isInActive
                ? "colorTheme.paymentMethodTitleInactive"
                : "colorTheme.paymentMethodCirTextActive"
            }
            opacity={isInActive ? 0.5 : 1}
            style={styles.fastFundTitleIndexTextStyle}
          >
            {titleIndex}
          </Text>
        </ImageBackground>
      )}

      <Text
        color={
          isInActive
            ? "colorTheme.paymentMethodTitleInactive"
            : "colorTheme.paymentMethodTitleActive"
        }
        style={
          isInActive
            ? styles.displayTextInActiveStyle
            : styles.displayTextActiveStyle
        }
      >
        {t(displayText)}
      </Text>
    </View>
  );
};

export default PaymentTitle;
