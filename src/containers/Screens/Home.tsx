import React, { useState, useEffect, useContext } from "react";
import { ScrollView, Text, View } from "native-base";
import { useTranslation } from "react-i18next";
import { Image, ImageBackground } from "react-native";
import SecureStorage from "react-native-encrypted-storage";
import { useDispatch, useSelector } from "react-redux";
import { DynamicAlert } from "../../components/Alert";
import Welcome from "../../components/Welcome";
import { ImageContext } from "../../containers/context/context";
import * as HomeServices from "../../services/HomeServices";
import {
  STORED_HOME_DATA,
  STORED_PAGE_STATE,
} from "../../store/actions/home/types";
import { STORED_TOKEN } from "../../store/actions/token/types";
import {
  ChargeOffCircularBarColor,
  ChargeOffCircularTintColor,
  DelinquentCircularBarColor,
  GoodStandingCircularBarColor,
  GoodStandingCircularTintColor,
} from "../../theme/BackgroundColor";
import styles from "../styles/homeMainStyles";
import HomeLower from "./HomeLower";
import HomeLowerchargeOff from "./HomeLowerchargeOff";
import HomeLowerpaidOff from "./HomeLowerpaidOff";
import LoanDetails from "./LoanDetails";
import CircularProgressCard from "./CustomComponents/CircularProgressCard";
import HeadertitleComponent from "../../containers/Payment/Components/HeaderTitleComponent";
import DividerComponent from "../../containers/Payment/Components/DividerComponent";
import { useErrorScreen } from "./CustomComponents/useErrorScreen";
import { IS_MAX_LEND } from "../../utils/AppUtils";
import TextComponent from "./CustomComponents/TextComponent";

interface HomeState {
  option: number;
  optionTab: number;
  activeTabValue: number;
  loanStatus: {
    pending: Boolean;
    withDrawn: Boolean;
    voided: Boolean;
    returnedDebt: Boolean;
    transferredDebt: Boolean;
    chargeOff: Boolean;
    paidOff: Boolean;
    delinquency: Boolean;
  };
  arrayLength: any[];
  screenStatus: "loandetails" | "repayment";
  homeLoanStatusCode: string;
  circleLowerValue?: any[];
  progressValue?: number;
  principalPaid?: number;
  totalLoanAmount?: number;
  boxDate?: string;
  boxAmount?: number;
  homeListData?: any[];
  circleLength: number;
  counter: number;
}

const Home: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const imageContext = useContext(ImageContext);
  const { token } = useSelector((state: any) => state.tokenReducer);
  const { storedHomeData } = useSelector((state: any) => state.homeReducer);
  const errorUI = useErrorScreen();

  const [state, setState] = useState<HomeState>({
    option: 0,
    optionTab: 0,
    activeTabValue: 0,
    loanStatus: {
      pending: false,
      withDrawn: false,
      voided: false,
      returnedDebt: false,
      transferredDebt: false,
      chargeOff: false,
      paidOff: false,
      delinquency: false,
    },
    arrayLength: [],
    screenStatus: "repayment",
    homeLoanStatusCode: "",
    circleLength: 0,
    counter: 0,
  });

  const [showLowerSection, setShowLowerSection] = useState<boolean>(true);

  const switchTab = () => {
    setState((prev) => ({
      ...prev,
      screenStatus: prev.optionTab === 0 ? "loandetails" : "repayment",
      optionTab: prev.optionTab === 0 ? 1 : 0,
    }));
  };

  useEffect(() => {
    if (!state.circleLowerValue) return;

    state.circleLowerValue.forEach((i) => {
      if (i.loanStatusCode) {
        setState((prev) => ({
          ...prev,
          homeLoanStatusCode: i.loanStatusCode,
        }));
      }
    });
  }, [state.circleLowerValue]);

  useEffect(() => {
    const fetchData = async () => {
      await SecureStorage.setItem("idleUserInsideHome", "true");

      try {
        const homeFetchData = await HomeServices.homeFetchData(token);

        if (homeFetchData?.data?.accountHeader) {
          dispatch({
            type: STORED_HOME_DATA,
            payload: { storedHomeData: homeFetchData.data },
          });
          dispatch({
            type: STORED_TOKEN,
            payload: { token: homeFetchData.data.tokenToUse },
          });
          dispatch({
            type: STORED_PAGE_STATE,
            payload: { storedPageState: "Menu" },
          });

          setState((prev) => ({
            ...prev,
            circleLowerValue: homeFetchData.data.currentFullScheduleInfo,
            progressValue: homeFetchData.data.accountHeader.creditUsedPercent,
            principalPaid: homeFetchData.data.accountHeader.principalPaid,
            totalLoanAmount: homeFetchData.data.accountHeader.creditLimit,
            boxDate: homeFetchData.data.accountHeader.nextPaymentDate,
            boxAmount: homeFetchData.data.accountHeader.minPaymentAmount,
            homeListData: homeFetchData.data.recentScheduleInfo,
            loanStatus: homeFetchData.data.accountHeader.customerLoanStatusData,
            circleLength: homeFetchData.data.currentFullScheduleInfo?.length,
          }));

          homeFetchData.data.currentFullScheduleInfo?.forEach((i: any) => {
            if (i.pmtApplNo > 0) {
              setState((prev) => ({ ...prev, counter: i.paymentNumber }));
            }
          });
        } else {
          DynamicAlert("", t("AlertMessages.genericError"));
        }
      } catch (error) {
        DynamicAlert("", t("AlertMessages.genericError"));
      }
    };

    fetchData();
  }, []);

  const evaluateLowerSection = () => {
    const header = storedHomeData?.accountHeader;
    if (!header) return false;

    const ls = state.loanStatus;
    if (
      ls.pending ||
      ls.withDrawn ||
      !header.customerLoanStatusData?.originalApplNo ||
      header.loanStatusCode === "I" ||
      ls.voided ||
      ls.returnedDebt ||
      ls.transferredDebt
    ) {
      return false;
    }

    return true;
  };

  useEffect(() => {
    const header = storedHomeData?.accountHeader;
    if (!header) return;
    setShowLowerSection(evaluateLowerSection());
  }, [state.loanStatus, storedHomeData]);

  const renderDelinquentCircularProgress = () => (
    <CircularProgressCard
      progressValue={storedHomeData.accountHeader.creditUsedPercent}
      tintColor="#b70000"
      backgroundColor={DelinquentCircularBarColor}
      onButtonClick={switchTab}
    >
      <Image
        source={imageContext.assets.homeAlertRed}
        style={{
          height: 48,
          width: 55,
          marginTop: 10,
          resizeMode: "contain",
        }}
      />
      <Text color="colorTheme.red" marginTop={5} style={styles.largeTextStyle}>
        {t("repaymentPastDue")}
      </Text>
      <Text color="colorTheme.red" style={styles.largeTextStyle}>
        {t("repaymentPastDueNext")}
      </Text>
      <Text color="colorTheme.homeText" style={styles.smallTextStyle}>
        {IS_MAX_LEND ? "" : t("repaymentPastDueContact")}
      </Text>
      <Text color="colorTheme.homeText" style={styles.smallTextStyle}>
        {IS_MAX_LEND
          ? t("repaymentPastDuePaymentMaxlend")
          : t("repaymentPastDueService")}
      </Text>
      <Text color="colorTheme.homeText" style={styles.smallTextStyle}>
        {IS_MAX_LEND
          ? t("repaymentPastDueCallMaxlend")
          : t("repaymentPastDueNum")}
      </Text>
      <Text color="colorTheme.homeText" style={styles.smallTextStyle}>
        {IS_MAX_LEND ? "" : t("repaymentPastDueAccount")}
      </Text>
    </CircularProgressCard>
  );

  const renderGoodStandingCircularProgress = () => (
    <CircularProgressCard
      progressValue={storedHomeData.accountHeader.creditUsedPercent}
      tintColor={GoodStandingCircularTintColor}
      backgroundColor={GoodStandingCircularBarColor}
      innerChildrenBg="transparent"
      onButtonClick={switchTab}
    >
      <TextComponent
        content={`${storedHomeData?.accountHeader?.creditUsedPercent}%`}
        color="colorTheme.loanDeatilsPaidAmt"
        fontFamily="fontBrand.homeCirclePercentage"
        fontWeight={"900"}
        style={styles.heavyTextSyle}
      />
      <TextComponent
        content={`${t("homeInnerCircle")} $${(
          storedHomeData?.accountHeader?.creditLimit || 0
        ).toFixed(2)}`}
        color="colorTheme.loanDeatilsReward"
        fontFamily="fontBrand.homeCircleAmount"
        style={styles.goodStandingText}
      />
      <TextComponent
        content={t("homeInnerCircleLast")}
        color="colorTheme.loanDeatilsReward"
        fontFamily="fontBrand.homeCircleText2"
        style={styles.goodStandingText}
      />
    </CircularProgressCard>
  );
  const renderChargeOffCircularProgress = () => (
    <CircularProgressCard
      progressValue={storedHomeData.accountHeader.creditUsedPercent}
      tintColor={ChargeOffCircularTintColor}
      backgroundColor={ChargeOffCircularBarColor}
      onButtonClick={switchTab}
    >
      <Image
        source={imageContext.assets.homeAlertRed}
        style={{
          height: 48,
          width: 55,
          marginTop: 10,
          resizeMode: "contain",
        }}
      />
      <Text color="colorTheme.red" style={styles.largeTextStyle} marginTop={2}>
        {t("repaymentPastDue")}
      </Text>
      <Text color="colorTheme.red" style={styles.largeTextStyle}>
        {t("repaymentPastDueNext")}
      </Text>
      <View style={{ marginRight: 2, marginLeft: 2 }}>
        <Text color="colorTheme.white" style={styles.smallTextStyle}>
          {IS_MAX_LEND ? "" : t("repaymentPastDueContact")}
        </Text>
        <Text color="colorTheme.white" style={styles.smallTextStyle}>
          {IS_MAX_LEND
            ? t("repaymentPastDuePaymentMaxlend")
            : t("repaymentPastDueService")}
        </Text>
        <Text color="colorTheme.white" style={styles.smallTextStyle}>
          {IS_MAX_LEND
            ? t("repaymentPastDueCallMaxlend")
            : t("repaymentPastDueNum")}
        </Text>
        <Text color="colorTheme.white" style={styles.smallTextStyle}>
          {IS_MAX_LEND ? "" : t("repaymentPastDueAccount")}
        </Text>
      </View>
    </CircularProgressCard>
  );

  const renderLoanDetailsView = () => (
    <View
      style={{
        justifyContent: "center",
        alignItems: "center",
        marginTop: 5,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          marginBottom: 10,
        }}
      >
        <Text
          color="colorTheme.loanDeatilsReward"
          style={styles.homeDetailsNextTitle}
          fontFamily="fontBrand.homeRewardsLevel"
          fontStyle="normal"
          fontWeight="400"
        >
          {t("loanDetailsNextTitle")}:{"   "}
        </Text>
        <Text
          color="colorTheme.loanDeatilsReward"
          style={styles.homeDetailsNextTitle}
          fontFamily="fontBrand.homeRewardsDetails"
          fontStyle="normal"
          fontWeight="700"
          textTransform="uppercase"
        >
          {storedHomeData?.accountHeader?.vipLevelDescription}
        </Text>
      </View>
      <LoanDetails secondTab={switchTab} />
    </View>
  );

  const renderMiddleView = () => {
    if (state.loanStatus.delinquency) {
      return state.screenStatus === "repayment"
        ? renderDelinquentCircularProgress()
        : renderLoanDetailsView();
    }

    if (state.loanStatus.chargeOff) {
      return state.screenStatus === "repayment"
        ? renderChargeOffCircularProgress()
        : renderLoanDetailsView();
    }

    if (state.progressValue !== undefined) {
      return state.screenStatus === "repayment"
        ? renderGoodStandingCircularProgress()
        : renderLoanDetailsView();
    }

    return null;
  };

  const renderLowerSection = () => {
    if (!showLowerSection) {
      return null;
    }

    if (state.loanStatus.chargeOff) {
      return <HomeLowerchargeOff />;
    }

    if (state.loanStatus.paidOff) {
      return <HomeLowerpaidOff />;
    }

    if (state.homeLoanStatusCode === "N") {
      return (
        <View style={{ flex: 1 }}>
          <DividerComponent width={"95%"} />
          <HomeLower
            dataParenttoChild={state.circleLength}
            dataHometoLower={state.counter}
          />
        </View>
      );
    }

    return null;
  };

  if (errorUI) {
    return errorUI;
  }
  return (
    <>
      <Welcome />
      <ImageBackground
        source={imageContext.assets.AppBG}
        style={styles.backImage}
      >
        {storedHomeData?.accountHeader && (
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            style={{ flex: 1, top: 20 }}
          >
            <View style={styles.MainBoxStyle}>
              {!state.loanStatus.withDrawn &&
                !(
                  storedHomeData.accountHeader.customerLoanStatusData
                    .originalApplNo === 0 ||
                  storedHomeData.accountHeader.loanStatusCode === "I"
                ) &&
                !state.loanStatus.pending &&
                !state.loanStatus.voided &&
                !state.loanStatus.returnedDebt &&
                !state.loanStatus.transferredDebt && (
                  <HeadertitleComponent
                    showBackBtn={false}
                    dividerWidth={"95%"}
                    title={
                      state.screenStatus === "repayment"
                        ? "repaymentTitle"
                        : "loanDetailsTitle"
                    }
                  />
                )}

              <View flexDirection="row" justifyContent="center">
                {renderMiddleView()}
              </View>

              <View style={styles.homeLowerStyle}>{renderLowerSection()}</View>
              <View marginBottom={40} />
            </View>
          </ScrollView>
        )}
      </ImageBackground>
    </>
  );
};

export default Home;
