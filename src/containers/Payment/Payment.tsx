import { ScrollView, View } from "native-base";
import React, { useContext, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { ImageBackground } from "react-native";
import Welcome from "../../components/Welcome";
import { ImageContext } from "../context/context";
import styles from "../styles/paymentStyle";
import ACSPaymentDate from "./ACSPaymentDate";
import ACSPaymentDetails from "./ACSPaymentDetails";
import ACSPaymentMethod from "./ACSPaymentMethod";
import ACSPaymentThanks from "./ACSPaymentThanks";
import ACSReviewAuthorization from "./ACSReviewAuthorization";
import PaymentDate from "./PaymentDate";
import PaymentDetails from "./PaymentDetails";
import PaymentError from "./PaymentError";
import PaymentMethod from "./PaymentMethod";
import PaymentThanks from "./PaymentThanks";
import PaymentType from "./PaymentType";
import ReviewAuthorization from "./ReviewAuthorization";
import { usePaymentHandler } from "./CustomHooks/usePaymentHandler";
import { useNavigation } from "@react-navigation/native";
import { usePaymentInitialization } from "./CustomHooks/usePaymentInitializer";
import ACSPaymentAmount from "./ACSPaymentAmount";
import { useErrorScreen } from "../../containers/Screens/CustomComponents/useErrorScreen";
import TextComponent from "../../containers/Screens/CustomComponents/TextComponent";
import { MenuNavigationProp } from "containers/Screens/Utils/types";

const Payment: React.FC = () => {
  const { t } = useTranslation();
  const context = useContext(ImageContext);
  const navigation = useNavigation<MenuNavigationProp>();
  const errorComponent = useErrorScreen();

  const { homeReducer } = useSelector((state: any) => state);
  const payment = useSelector(
    (state: any) => state.paymentReducer.paymentdetails,
  );
  const customerLoanStatus =
    homeReducer.storedHomeData?.accountHeader?.customerLoanStatusData;

  const isDelinquency = customerLoanStatus?.delinquency;
  const isChargeOff = customerLoanStatus?.chargeOff;
  const isACSPayment = isChargeOff || isDelinquency;

  const initializePayment = usePaymentInitialization();

  // Helper functions for complex state updates
  const {
    handleDebitThanks,
    handleReviewPayoffEditDate,
    handleACHMultiThanks,

    paymentGlobalState,
    updatePaymentGlobalState,
  } = usePaymentHandler();

  const {
    thankYouComponentStatus,
    reviewComponentStatus,
    paymentTypeThanks,
    thanksPlus,
    thanksPayOff,
  } = paymentGlobalState;

  useEffect(() => {
    if (!isChargeOff) {
      initializePayment();
    }
  }, [isChargeOff]);

  const goHome = () => {
    updatePaymentGlobalState({
      thankYouComponentStatus: false,
      reviewComponentStatus: false,
      paymentDateStatusCallback: false,
      paymentTypeStatus: true,
      paymentMethodStatus: false,
      paymentNextTypeStatus: false,
      paymentPlusTypeStatus: false,
      thanksPayOff: false,
      thanksPlus: false,
    });
    navigation.reset({ index: 0, routes: [{ name: "Home" }] });
  };

  const isValidPayment = payment && payment.status && payment.isValidForPayment;

  const PaymentErrorHandler = ({ paymentdetails }: { paymentdetails: any }) => {
    if (!paymentdetails)
      return <PaymentError errorFlag="paymentDetailsFalse" />;
    if (!paymentdetails.isValidForPayment)
      return <PaymentError errorFlag="isValidForPaymentFalse" />;
    if (!paymentdetails.canUseExistingBank)
      return <PaymentError errorFlag="canUseExistingBankFalse" />;
    return null;
  };
  const errorView = () => <PaymentErrorHandler paymentdetails={payment} />;

  if (!homeReducer.storedHomeData) return null;

  const renderPaymentView = () => (
    <ScrollView
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      style={{ flex: 1, top: 20 }}
    >
      {/* Payment Details */}
      <View>{isACSPayment ? <ACSPaymentDetails /> : <PaymentDetails />}</View>

      {/* Main payment flow */}
      {!reviewComponentStatus && !thankYouComponentStatus && (
        <>
          {/* Payment Method */}
          {isACSPayment ? <ACSPaymentMethod /> : <PaymentMethod />}

          {/* Payment Amount */}
          <View style={styles.typeStyle}>
            {isACSPayment ? (
              <ACSPaymentAmount isDeliquency={isDelinquency ?? false} />
            ) : (
              <PaymentType />
            )}
          </View>

          {/* Payment Date */}
          <View style={styles.dateStyle}>
            {isACSPayment ? <ACSPaymentDate /> : <PaymentDate />}
          </View>
        </>
      )}

      {/* Review & Authorization */}
      {reviewComponentStatus && (
        <View style={styles.reviewStyle}>
          {isACSPayment ? (
            <ACSReviewAuthorization
              isDeliquency={isDelinquency ?? false}
              reviewDebitToParentThanks={handleDebitThanks}
              reviewDebitPayOffToParentDate={handleReviewPayoffEditDate}
              achMultiReviewToThanks={handleACHMultiThanks}
              paymentTypeToParent={(data) =>
                updatePaymentGlobalState({
                  paymentTypeThanks: data,
                })
              }
            />
          ) : (
            <ReviewAuthorization />
          )}
        </View>
      )}

      {/* Payment Thanks */}
      {thankYouComponentStatus && (
        <View style={styles.thanksStyle}>
          {isACSPayment ? (
            <ACSPaymentThanks
              parentToPaymentType={paymentTypeThanks}
              thanksToHome={goHome}
            />
          ) : (
            <PaymentThanks
              parentToChildPlusData={thanksPlus}
              parentToChildPayOffData={thanksPayOff}
              thanksToHome={goHome}
            />
          )}
        </View>
      )}

      {/* Static text */}
      <View style={styles.endText}>
        {!thankYouComponentStatus && (
          <TextComponent
            content={t("paymentStaticTextOne")}
            color="colorTheme.paymentTypeExpandText1"
            textAlign="center"
            fontFamily="fontBrand.paymentStaticTextOne"
            fontStyle="italic"
            fontWeight="600"
            style={styles.staticTextStyle}
          />
        )}
        {isACSPayment && reviewComponentStatus && (
          <TextComponent
            content={t("paymentStaticTextReview")}
            color="colorTheme.paymentTypeExpandText1"
            textAlign="center"
            fontFamily="fontBrand.paymentStaticTextOne"
            fontStyle="italic"
            fontWeight="600"
            style={styles.staticTextStyle}
          />
        )}
      </View>

      <View marginBottom={40} />
    </ScrollView>
  );

  if (errorComponent) {
    return errorComponent;
  }

  return (
    <>
      <Welcome />
      <ImageBackground source={context.assets.AppBG} style={styles.backImage}>
        {isValidPayment ? renderPaymentView() : errorView()}
      </ImageBackground>
    </>
  );
};

export default Payment;
