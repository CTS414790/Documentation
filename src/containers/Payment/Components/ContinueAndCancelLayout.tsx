import DeactivePaymentButton from "../../../components/DeactivePaymentButton";
import ActivePaymentButton from "../../../components/ActivePaymentButton";
import { isLargeIphone } from "../../../containers/styles/iPhoneScreens";
import { Text, View } from "native-base";
import React from "react";
import { useTranslation } from "react-i18next";
import {
  Dimensions,
  Platform,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
const isiPhoneLarge = isLargeIphone();
const { height, width } = Dimensions.get("window");

type ContinueAndCancelLayoutProps = {
  activeBtnName?: string;
  cancelBtnName?: string;
  isContinueDisabled: boolean;
  onPressContinue: () => void;
  onPressCancel: () => void;
};
const ContinueAndCancelLayout = ({
  activeBtnName = "CONTINUE",
  cancelBtnName = "Cancel",
  onPressContinue,
  onPressCancel,
  isContinueDisabled,
}: ContinueAndCancelLayoutProps) => {
  const { t } = useTranslation();
  return (
    <View style={styles.mainContainer}>
      <View style={styles.activeBtnView}>
        {!isContinueDisabled ? (
          <TouchableOpacity onPress={onPressContinue}>
            <ActivePaymentButton fromParent={activeBtnName} />
          </TouchableOpacity>
        ) : (
          <DeactivePaymentButton fromParent={activeBtnName} />
        )}
      </View>
      <View>
        <TouchableOpacity onPress={onPressCancel}>
          <Text
            color="colorTheme.paymentMethodCancel"
            fontFamily="fontBrand.paymentMethodCancel"
            fontStyle="normal"
            fontWeight="700"
            textDecorationColor="colorTheme.paymentMethodCancel"
            style={styles.methodCancelBtn}
          >
            {t(cancelBtnName)}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ContinueAndCancelLayout;

const styles = StyleSheet.create({
  methodCancelBtn: {
    fontSize: isiPhoneLarge ? 18 : 16,
    textDecorationLine: "underline",
    textAlign: "center",
    paddingBottom: Platform.OS === "android" ? 20 : isiPhoneLarge ? 20 : 15,
    fontWeight: "bold",
  },
  mainContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginTop: 15,
  },
  activeBtnView: {
    height: height / 12,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
});
