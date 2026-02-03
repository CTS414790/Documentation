import React, { useContext } from "react";
import { Image, Pressable, View } from "native-base";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import { useSelector } from "react-redux";
import Moment from "moment";
import { ImageContext } from "../../containers/context/context";
import {
  ChargeOffCircularBarColor,
  ChargeOffCircularBarColor1,
  DelinquentCircularBarColor,
  GoodStandingCircularBarColor,
  GoodStandingCircularBorderColor,
  ChargeOffCircularTintColor,
} from "../../theme/BackgroundColor";
import styles from "../styles/homeComponentStyle";
import TextComponent from "./CustomComponents/TextComponent";
import CircularProgressCard from "./CustomComponents/CircularProgressCard";
import { IS_LEVEL_UP } from "../../utils/AppUtils";

type LoanDetailsProps = {
  secondTab: () => void;
};

const LoanDetails = ({ secondTab }: LoanDetailsProps) => {
  const imageData = useContext(ImageContext);
  const homeReducer = useSelector((state: any) => state.homeReducer);

  if (!homeReducer.storedHomeData) {
    return null;
  }

  const {
    principalPaid,
    creditLimit,
    creditUsedPercent,
    originalApplNo,
    originationDate,
    customerLoanStatusData,
  } = homeReducer.storedHomeData.accountHeader;

  const isProblemStatus =
    customerLoanStatusData.delinquency || customerLoanStatusData.chargeOff;
  const paymentCount =
    homeReducer.storedHomeData.currentFullScheduleInfo.length.toString();

  const fundedLabel =
    IS_LEVEL_UP && customerLoanStatusData.chargeOff ? "funded" : "dateFunded";

  const renderCircularProgress = () => {
    if (isProblemStatus) {
      return (
        <CircularProgressCard
          size={hp("20%")}
          width={7}
          containerStyle={{ marginTop: 0 }}
          progressValue={creditUsedPercent}
          showButtons={false}
          tintColor={ChargeOffCircularTintColor}
          backgroundColor={
            customerLoanStatusData.chargeOff
              ? ChargeOffCircularBarColor
              : customerLoanStatusData.delinquency
              ? DelinquentCircularBarColor
              : ChargeOffCircularBarColor1
          }
        >
          <View style={styles.problemStatusContent}>
            <Image
              source={imageData.assets.RedExclamation}
              alt="warning"
              style={styles.warningIcon}
            />
            <TextComponent
              color="colorTheme.red"
              fontWeight={"700"}
              content="loanDetailsPastdue"
              style={styles.loanDetailsWarningText}
            />
          </View>
        </CircularProgressCard>
      );
    }

    return (
      <CircularProgressCard
        size={hp("20%")}
        width={5}
        containerStyle={{ marginTop: 0 }}
        progressValue={creditUsedPercent}
        showButtons={false}
        tintColor={GoodStandingCircularBorderColor}
        backgroundColor={GoodStandingCircularBarColor}
      >
        <>
          <TextComponent
            content={`${creditUsedPercent}%`}
            color="colorTheme.loanDeatilsPaidAmt"
            fontSize={33}
            fontFamily="fontBrand.loanDetailsCirclePer"
          />
          <TextComponent
            content="loanDetailsOf"
            color="colorTheme.loanDeatilsReward"
            fontWeight={"500"}
            fontSize={10}
            fontFamily="fontBrand.loanDetailsCircleText"
            textTransform="uppercase"
          />
        </>
      </CircularProgressCard>
    );
  };

  const renderUpperContainer = () => {
    return (
      <View
        style={{
          alignItems: "center",
          flexDirection: "row",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <Pressable onPress={secondTab}>
          <Image
            source={imageData.assets.Left}
            style={styles.loanDetailsLeftimage}
          />
        </Pressable>

        <View style={{ alignItems: "flex-start" }}>
          <TextComponent
            content="homePrincipalPaid"
            fontFamily="fontBrand.loanDetailsTop"
            style={styles.BoxTextStyle}
          />
          <TextComponent
            content={`$${principalPaid.toFixed(2)}`}
            style={styles.BoxDataStyle}
            fontFamily="fontBrand.loanDeatilsTopData"
            fontWeight={700}
          />

          <TextComponent
            content="homeloanDetailsAmount"
            style={styles.BoxTextStyle}
            fontFamily="fontBrand.loanDetailsTop"
            fontSize={14}
          />

          <TextComponent
            content={`$${creditLimit.toFixed(2)}`}
            style={styles.BoxDataStyle}
            fontFamily="fontBrand.loanDeatilsTopData"
            fontWeight={700}
          />
        </View>

        {renderCircularProgress()}

        <Pressable disabled={true}>
          <Image
            source={imageData.assets.Right}
            style={styles.loanDetailsRightimage}
          />
        </Pressable>
      </View>
    );
  };

  const LoanDetailText = ({
    content,
    data = false,
  }: {
    content: string;
    data?: boolean;
  }) => (
    <TextComponent
      content={content}
      color="colorTheme.loanDeatilsReward"
      style={data ? styles.loanDataTextStyle : styles.loanHeadingTextStyle}
      fontWeight={data ? "700" : "500"}
      fontFamily={
        data ? "fontBrand.loanDetailsCenterData" : "fontBrand.loanDetailsCenter"
      }
    />
  );

  const LoanStat = ({ label, value }: { label: string; value: string }) => (
    <View style={styles.centerTextStyle}>
      <LoanDetailText content={label} />
      <LoanDetailText content={value} data />
    </View>
  );

  return (
    <View style={styles.loanDetailsMainConatainerStyle}>
      <View style={styles.loanDetailsMainBox}>
        {renderUpperContainer()}
        {/* Contact Message */}
        {isProblemStatus && (
          <TextComponent
            content="loanDetailsContact"
            color="colorTheme.loanDeatilsReward"
            fontFamily="fontBrand.loanDetailsCenter"
            fontStyle="normal"
            style={styles.contactMessageStyle}
          />
        )}

        {/* Interest Text */}
        <TextComponent
          content="loanDetailsInterest"
          color="colorTheme.loanDeatilsReward"
          fontFamily="fontBrand.loanDetailsFullText"
          fontStyle="normal"
          fontWeight={600}
          style={[
            styles.contactMessageStyleLower,
            { marginTop: isProblemStatus ? 4 : 40 },
          ]}
        />

        {/* Center Info Section */}
        <View style={styles.loanDetailsCenterStyle}>
          <LoanStat label="loanNum" value={originalApplNo} />
          <View style={styles.loanDetailsVerticalDivider} />
          <LoanStat label="payments" value={paymentCount} />
          <View style={styles.loanDetailsVerticalDivider} />
          <LoanStat
            label={fundedLabel}
            value={Moment(originationDate).format("MM/DD/YYYY")}
          />
        </View>
      </View>
    </View>
  );
};
export default LoanDetails;
