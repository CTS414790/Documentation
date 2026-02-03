import React from "react";
import { View, Text, Center, HStack, Checkbox } from "native-base";
import { IS_FAST_FUND } from "../../../utils/AppUtils";
import ContinueAndCancelLayout from "./ContinueAndCancelLayout";
import { ACSReviewState } from "../Utils/Payment_Types";
import { useTranslation } from "react-i18next";
import styles from "../../styles/ACSReviewAuthorizationStyles";

type ReviewAuthorizationFooterProps = {
  state: ACSReviewState;
  isDebitPayment: boolean;

  onPressContinue: () => void;
  onPressCancel: () => void;
  onCheckBoxClick: (val: boolean) => void;
};

const ReviewAuthorizationFooter = ({
  state,
  isDebitPayment,

  onPressContinue,
  onPressCancel,
  onCheckBoxClick,
}: ReviewAuthorizationFooterProps) => {
  const { t } = useTranslation();

  return (
    <>
      <View backgroundColor="colorTheme.reviewLowerBox">
        <Center mx={IS_FAST_FUND ? 6 : 8} mt={6} mb={5}>
          <HStack space={3} justifyContent="center" alignItems="center">
            <Checkbox
              onChange={(e) => onCheckBoxClick(e)}
              value={state.checkVal.toString()}
              accessibilityLabel="checkbox"
              isChecked={state.checkVal}
              style={{
                height: IS_FAST_FUND ? 15 : 20,
                width: IS_FAST_FUND ? 15 : 20,
              }}
              opacity={IS_FAST_FUND && state.checkVal !== true ? 0 : 1}
            />
            <Text
              textAlign="left"
              color="colorTheme.checkboxText"
              fontWeight="700"
              fontFamily="fontBrand.reviewAuthAgreeTextForAch"
              fontStyle="normal"
              style={styles.ReviewPayText}
            >
              {isDebitPayment
                ? `${t("ACHAuthorize")} ${t("ACHAuthorize1")}`
                : t("ACHAuthorizeChecking")}
            </Text>
          </HStack>
        </Center>
      </View>

      <ContinueAndCancelLayout
        activeBtnName="SUBMIT PAYMENT"
        isContinueDisabled={!state.checkVal}
        onPressCancel={onPressCancel}
        onPressContinue={onPressContinue}
      />
    </>
  );
};

export default ReviewAuthorizationFooter;
