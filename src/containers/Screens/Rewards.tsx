import React, { useState, useContext } from "react";
import { Text, View } from "native-base";
import { useTranslation } from "react-i18next";
import {
  Dimensions,
  Image,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useSelector, useDispatch } from "react-redux";

import Welcome from "../../components/Welcome";
import { ImageContext } from "../../containers/context/context";
import { NetworkContext } from "../../containers/context/NetworkContext";
import { STORED_PAGE_STATE } from "../../store/actions/home/types";

import styles from "../styles/rewardsStyle";
import { useNavigation } from "@react-navigation/native";
import HeadertitleComponent from "../../containers/Payment/Components/HeaderTitleComponent";
import { MenuNavigationProp } from "./Utils/types";
import {
  IS_FAST_FUND,
  IS_HELP_FULL,
  IS_LEVEL_UP,
  IS_MAX_LEND,
} from "../../utils/AppUtils";

interface RewardLevel {
  initialState: string;
  isOpenGreen: boolean;
  isOpenSilver: boolean;
  isOpenGold: boolean;
  isOpenPlatinum: boolean;
}

interface RootState {
  homeReducer: {
    storedHomeData: {
      accountHeader?: {
        vipLevelDescription: string | null;
      };
    };
  };
}

const { width, height } = Dimensions.get("window");

const Rewards: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const homeReducer = useSelector((state: RootState) => state.homeReducer);
  const imageData = useContext(ImageContext);
  const network = useContext(NetworkContext);
  const navigation = useNavigation<MenuNavigationProp>();

  const getInitialVipLevel = (): string => {
    if (!homeReducer.storedHomeData.accountHeader?.vipLevelDescription) {
      if (IS_MAX_LEND) return "green";
      if (IS_LEVEL_UP) return "emerald";
      if (IS_FAST_FUND) return "pro";
      return "blue";
    }
    return homeReducer.storedHomeData.accountHeader.vipLevelDescription.toLowerCase();
  };

  const [rewardState, setRewardState] = useState<RewardLevel>({
    initialState: getInitialVipLevel(),
    isOpenGreen: false,
    isOpenSilver: false,
    isOpenGold: false,
    isOpenPlatinum: false,
  });

  const goBack = () => {
    dispatch({ type: STORED_PAGE_STATE, payload: { storedPageState: "Menu" } });
    navigation.goBack();
  };

  const changeTab = (option: string) => {
    setRewardState((prev) => ({ ...prev, initialState: option }));
  };

  const SubscriptText = ({
    base,
    exponent,
  }: {
    base: string;
    exponent: string;
  }) => (
    <View style={{ flexDirection: "row", height: 18, top: 2 }}>
      <View>
        <Text style={{ fontSize: 17 }} color="colorTheme.rewardText">
          {base}
        </Text>
      </View>
      <View style={{ alignItems: "center" }}>
        <Text style={{ fontSize: 13 }} color="colorTheme.rewardText">
          {exponent}
        </Text>
      </View>
    </View>
  );

  const renderLevelButton = (
    level: string,
    title: string,
    starAsset: any,
    colorKey: string,
    inActiveColorKey: string
  ) => {
    const isActive = rewardState.initialState === level;
    const isHelpfulBundle = IS_HELP_FULL;

    if (isActive) {
      return (
        <View
          style={{
            width: width * 0.3,
            height: height * 0.12,
          }}
          backgroundColor="colorTheme.rewardsListBG"
          borderColor="colorTheme.rewardsBdClr"
        >
          <Image
            alt={`${level}Star`}
            source={starAsset}
            style={styles.starImage}
          />
          <Text
            style={styles.levelTitleOpen}
            fontFamily="fontBrand.rewardsLevelName"
            fontStyle="normal"
            color={`colorTheme.${colorKey}`}
            fontWeight="700"
            textAlign={"center"}
          >
            {title}
          </Text>
        </View>
      );
    }

    return (
      <TouchableOpacity onPress={() => changeTab(level)}>
        <View
          style={{
            justifyContent: "center",
            width: width * 0.3,
            height: height * 0.06,
            opacity: isHelpfulBundle ? 1 : 0.5,
            borderTopLeftRadius: isHelpfulBundle ? 25 : 0,
            borderBottomRightRadius: isHelpfulBundle ? 25 : 0,
          }}
          backgroundColor={`colorTheme.rewards${inActiveColorKey}Clr`}
        >
          <Text
            style={styles.levelTitleClose}
            fontFamily="fontBrand.rewardsLevelName"
            fontStyle="normal"
            color="colorTheme.Level"
            fontWeight="700"
            textAlign="center"
          >
            {title}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  const renderLevelContent = () => {
    switch (rewardState.initialState) {
      case "emerald":
      case "green":
      case "pro":
      case "blue":
        return (
          <>
            <View style={{ flexDirection: "row" }}>
              <Text
                style={styles.loanTitle}
                fontFamily="fontBrand.rewardsLoanTitle"
                fontStyle="normal"
                color="colorTheme.rewardLoan"
                fontWeight="700"
              >
                {t("loans")}{" "}
              </Text>
              <Text
                style={styles.loanTitle}
                fontFamily="fontBrand.rewardsLoanNumbers"
                fontStyle="normal"
                color="colorTheme.rewardWhite"
                fontWeight="400"
              >
                {t("GreenOff")}
              </Text>
            </View>
            <Text
              style={styles.loanDescription}
              fontFamily="fontBrand.rewardsLoanText"
              fontStyle="normal"
              color="colorTheme.rewardText"
              fontWeight="400"
            >
              {t("GreenReward1")} <SubscriptText base="1" exponent="st" />{" "}
              {t("GreenReward2")} {t("GreenReward3")}
              <SubscriptText base="2" exponent="nd" />
              {t("GreenReward4")}
            </Text>
            <Text
              style={styles.loanSubDescription}
              fontFamily="fontBrand.rewardsLoanSubText"
              fontStyle="italic"
              color="colorTheme.rewardSubText"
              fontWeight="400"
            >
              {t("GreenComplete")}
            </Text>
          </>
        );
      case "silver":
      case "select":
        return (
          <>
            <View style={{ flexDirection: "row" }}>
              <Text
                style={styles.loanTitle}
                fontFamily="fontBrand.rewardsLoanTitle"
                fontStyle="normal"
                color="colorTheme.rewardLoan"
                fontWeight="700"
              >
                {t("loans")}{" "}
              </Text>
              <Text
                style={styles.loanTitle}
                fontFamily="fontBrand.rewardsLoanNumbers"
                fontStyle="normal"
                color="colorTheme.rewardWhite"
                fontWeight="400"
              >
                {t("SilverLoan")}
              </Text>
            </View>
            <Text
              style={styles.loanDescription}
              fontFamily="fontBrand.rewardsLoanText"
              fontStyle="normal"
              color="colorTheme.rewardText"
              fontWeight="400"
            >
              {t("SilverReward")}
            </Text>
            <Text
              style={styles.loanSubDescription}
              fontFamily="fontBrand.rewardsLoanSubText"
              fontStyle="italic"
              color="colorTheme.rewardSubText"
              fontWeight="400"
            >
              {t("SilverComplete")}
            </Text>
          </>
        );
      case "gold":
      case "premium":
        return (
          <>
            <View style={{ flexDirection: "row" }}>
              <Text
                style={styles.loanTitle}
                fontFamily="fontBrand.rewardsLoanTitle"
                fontStyle="normal"
                color="colorTheme.rewardLoan"
                fontWeight="700"
              >
                {t("loans")}{" "}
              </Text>
              <Text
                style={styles.loanTitle}
                fontFamily="fontBrand.rewardsLoanNumbers"
                fontStyle="normal"
                color="colorTheme.rewardWhite"
                fontWeight="400"
              >
                {t("GoldLoan")}
              </Text>
            </View>
            <Text
              style={styles.loanDescription}
              fontFamily="fontBrand.rewardsLoanText"
              fontStyle="normal"
              color="colorTheme.rewardText"
              fontWeight="400"
            >
              {t("GoldReward")}
            </Text>
            <Text
              style={styles.loanSubDescription}
              fontFamily="fontBrand.rewardsLoanSubText"
              fontStyle="italic"
              color="colorTheme.rewardSubText"
              fontWeight="400"
            >
              {t("GoldComplete")}
            </Text>
          </>
        );
      case "platinum":
      case "elite":
        return (
          <>
            <View style={{ flexDirection: "row" }}>
              <Text
                style={styles.loanTitle}
                fontFamily="fontBrand.rewardsLoanTitle"
                fontStyle="normal"
                color="colorTheme.rewardLoan"
                fontWeight="700"
              >
                {t("loan")}{" "}
              </Text>
              <Text
                style={styles.loanTitle}
                fontFamily="fontBrand.rewardsLoanNumbers"
                fontStyle="normal"
                color="colorTheme.rewardWhite"
                fontWeight="400"
              >
                {t("PlatinumOff")}
              </Text>
            </View>
            <Text
              style={styles.loanDescription}
              fontFamily="fontBrand.rewardsLoanText"
              fontStyle="normal"
              color="colorTheme.rewardText"
              fontWeight="400"
            >
              {t("PlatinumReward")}
            </Text>
            <Text
              style={styles.loanSubDescription}
              fontFamily="fontBrand.rewardsLoanSubText"
              fontStyle="italic"
              color="colorTheme.rewardSubText"
              fontWeight="400"
            >
              {t("PlatinumComplete")}
            </Text>
          </>
        );
      default:
        return null;
    }
  };

  if (!network.isConnected) {
    return (
      <ImageBackground
        alt="connectionErrorBG"
        source={imageData.assets.connectionErrorBG}
        style={styles.noNetworkBackImage}
      />
    );
  }

  return (
    <ImageBackground
      alt="AppBG"
      source={imageData.assets.AppBG}
      style={styles.backImage}
    >
      <Welcome />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        style={{ flex: 1, top: 20 }}
      >
        <View style={{ marginLeft: 20, marginRight: 12, flex: 1 }}>
          <HeadertitleComponent title={"myRewardsInner"} goBack={goBack} />

          <View style={styles.MainBoxStyle}>
            <View
              style={{
                width: width,
                height: height * 0.05,
                flexDirection: "row",
                alignItems: "flex-start",
              }}
            >
              <Text
                style={styles.currentLevelTitle}
                fontFamily="fontBrand.rewardsCurrentLevelTitle"
                fontStyle="normal"
                color="colorTheme.rewardsLevel"
                fontWeight="700"
              >
                {t("CurrentLevel")}
              </Text>

              {homeReducer.storedHomeData.accountHeader &&
                homeReducer.storedHomeData.accountHeader.vipLevelDescription !==
                  null && (
                  <Text
                    style={styles.currentLevel}
                    fontFamily="fontBrand.rewardsCurrentLevel"
                    fontStyle="normal"
                    color="colorTheme.rewardsLevel"
                    fontWeight="700"
                  >
                    {" "}
                    {
                      homeReducer.storedHomeData.accountHeader
                        .vipLevelDescription
                    }
                  </Text>
                )}
            </View>

            {/* Level selection and content */}
            <View
              style={{
                height: height * 0.36,
                flexDirection: "row",
                marginTop: 10,
              }}
            >
              {/* Level buttons */}
              <View
                style={{
                  backgroundColor: "transparent",
                  flex: 1,
                  flexDirection: "column",
                  justifyContent: "space-around",
                }}
              >
                {renderLevelButton(
                  IS_LEVEL_UP ? "emerald" : "green",
                  IS_LEVEL_UP
                    ? t("levelUpLevel1")
                    : IS_HELP_FULL
                    ? t("hflLevel1")
                    : t("maxlendLevel1"),
                  imageData.assets.EmeraldStar,
                  "Level1",
                  "Level1"
                )}
                {renderLevelButton(
                  "silver",
                  t("silver"),
                  imageData.assets.SilverStar,
                  "Level2",
                  "Silver"
                )}
                {renderLevelButton(
                  "gold",
                  t("gold"),
                  imageData.assets.GoldStar,
                  "Level3",
                  "Gold"
                )}
                {renderLevelButton(
                  "platinum",
                  t("platinum"),
                  imageData.assets.PlatinumStar,
                  "Level4",
                  "Platinum"
                )}
              </View>

              {/* Level content */}
              <View
                style={{
                  flex: 2,
                  flexDirection: "column",
                  justifyContent: "flex-start",
                  alignItems: "flex-start",
                  top: 10,
                  marginLeft: 10,
                }}
              >
                {renderLevelContent()}
              </View>
            </View>

            <View style={styles.rewardsFooter}>
              <Image
                alt="PreferredReward"
                source={imageData.assets.PreferredReward}
                style={styles.preferredImage}
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

export default Rewards;
