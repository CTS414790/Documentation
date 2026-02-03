import React, { useState, useContext } from "react";
import { Image, Text, View } from "native-base";

import { useTranslation } from "react-i18next";
import { ImageBackground, Pressable, ScrollView } from "react-native";
import { useSelector } from "react-redux";
import moment from "moment";
import Welcome from "../../components/Welcome";
import { ImageContext } from "../context/context";
import styles from "../styles/loanScheduleStyle";
import LoanScheduleListView from "./LoanScheduleListView";
import LoanScheduleMiddleView from "./LoanScheduleMiddleView";
import { IS_FAST_FUND, IS_HELP_FULL } from "../../utils/AppUtils";
import HeadertitleComponent from "../../containers/Payment/Components/HeaderTitleComponent";
import TextComponent from "./CustomComponents/TextComponent";
import { useErrorScreen } from "./CustomComponents/useErrorScreen";

const LoanSchedule: React.FC = () => {
  const { t } = useTranslation();
  const imageData = useContext(ImageContext);
  const { homeReducer } = useSelector((state: any) => state);
  const [expandView, setExpandView] = useState(false);
  const accountHeader = homeReducer.storedHomeData?.accountHeader;
  const customerStatus = accountHeader?.customerLoanStatusData;
  const errorUI = useErrorScreen();

  const renderLoanDetails = () => {
    if (!accountHeader) return null;

    return (
      <>
        <Pressable onPress={() => setExpandView(!expandView)}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              marginBottom: 20,
            }}
          >
            <TextComponent
              content="loanDetails"
              fontFamily="fontBrand.loanSchSubTitle"
              fontWeight="700"
              style={styles.loanDetailsTitle}
            />
            <Image
              alt={expandView ? "WhiteLeftArrow" : "GreenDownArw"}
              source={
                expandView
                  ? imageData.assets.WhiteLeftArrow
                  : imageData.assets.GreenDownArw
              }
              style={styles.toggleIcon}
            />
          </View>
        </Pressable>

        {expandView && (
          <View style={styles.expandedView}>
            {/* Amount Row */}
            <View style={styles.amountRow}>
              <Text
                color="colorTheme.loanSchTitle"
                fontFamily="fontBrand.loanSchTop"
                style={styles.loanAmountText}
              >
                {t("loanDetailsAmount")}:
              </Text>
              <Text
                fontFamily="fontBrand.loanSchTopData"
                color="colorTheme.loanSchData"
                style={styles.loanAmountValue}
              >
                ${accountHeader.creditLimit.toFixed(2)}
              </Text>
            </View>

            {/* Rewards and Payments Row */}
            <View style={styles.detailsRow}>
              <View style={styles.rewardsContainer}>
                <Text
                  color="colorTheme.loanSchTitle"
                  fontFamily="fontBrand.loanSchTop"
                  style={styles.detailLabel}
                >
                  {t("rewardsSch")}:
                </Text>
                <Text
                  fontFamily="fontBrand.loanSchTopData"
                  color="colorTheme.loanSchData"
                  style={styles.detailValue}
                >
                  {accountHeader.vipLevelDescription}
                </Text>
              </View>
              <View style={styles.paymentsContainer}>
                <Text
                  color="colorTheme.loanSchTitle"
                  fontFamily="fontBrand.loanSchTop"
                  style={styles.detailLabel}
                >
                  # of Payments:
                </Text>
                <Text
                  fontFamily="fontBrand.loanSchTopData"
                  color="colorTheme.loanSchData"
                  style={styles.detailValue}
                >
                  {homeReducer.storedHomeData.currentFullScheduleInfo.length}
                </Text>
              </View>
            </View>

            {/* Loan Number and Date Row */}
            <View style={styles.detailsRow}>
              <View style={styles.loanNumberContainer}>
                <Text
                  color="colorTheme.loanSchTitle"
                  fontFamily="fontBrand.loanSchTop"
                  style={styles.detailLabel}
                >
                  {t("paymentLoanNum")}:
                </Text>
                <Text
                  fontFamily="fontBrand.loanSchTopData"
                  color="colorTheme.loanSchData"
                  style={styles.detailValue}
                >
                  {accountHeader.originalApplNo}
                </Text>
              </View>
              <View style={styles.dateContainer}>
                <Text
                  color="colorTheme.loanSchTitle"
                  fontFamily="fontBrand.loanSchTop"
                  style={styles.detailLabel}
                >
                  {t("PaymentDate")}:
                </Text>
                <Text
                  fontFamily="fontBrand.loanSchTopData"
                  color="colorTheme.loanSchData"
                  style={styles.detailValue}
                >
                  {moment(accountHeader.originationDate).format("MM/DD/YYYY")}
                </Text>
              </View>
            </View>

            {/* Charge Off/Delinquency Messages */}
            {(customerStatus.chargeOff || customerStatus.delinquency) && (
              <View style={styles.statusMessageContainer}>
                <TextComponent
                  content="loanSchedulechargeOffStart"
                  fontFamily="fontBrand.loanSchedulechargeOffStart"
                  color={
                    customerStatus.delinquency
                      ? IS_FAST_FUND || IS_HELP_FULL
                        ? "colorTheme.loanSchChargeOffExtraText"
                        : "#fff"
                      : "colorTheme.loanSchChargeOffExtraText"
                  }
                  style={styles.loanDetailsPastDueText}
                />

                <TextComponent
                  content="loanSchedulechargeOffService"
                  fontFamily="fontBrand.loanSchedulechargeOffService"
                  color={
                    customerStatus.delinquency
                      ? IS_FAST_FUND || IS_HELP_FULL
                        ? "colorTheme.loanSchChargeOffExtraText"
                        : "#fff"
                      : "colorTheme.loanSchChargeOffExtraText"
                  }
                  style={styles.loanDetailsPastDueText}
                />
              </View>
            )}

            {/* Paid Off Status */}
          </View>
        )}
        {customerStatus.paidOff && (
          <View style={styles.paidOffContainer}>
            <Image
              source={imageData.assets.PaidOffCircleLoanSch}
              alt="PaidOffCircle"
              style={styles.paidOffImage}
            />
          </View>
        )}
      </>
    );
  };

  if (errorUI) {
    return errorUI;
  }

  return (
    <>
      <Welcome />
      <ImageBackground
        alt="accountHeader"
        source={imageData.assets.AppBG}
        resizeMode="cover"
      >
        {accountHeader && (
          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.MainStyle}>
              <HeadertitleComponent
                showBackBtn={false}
                dividerWidth={"100%"}
                title="paymentHeading"
              />

              {renderLoanDetails()}
              <LoanScheduleMiddleView />
              <LoanScheduleListView />
              <View marginBottom={300} />
            </View>
          </ScrollView>
        )}
      </ImageBackground>
    </>
  );
};

export default LoanSchedule;
