import Moment from "moment";
import { HStack, Image, Text, VStack } from "native-base";
import React, { FC, useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Dimensions,
  ImageBackground,
  Platform,
  ScrollView,
  TouchableOpacity,
  View,
} from "react-native";
import SplashScreen from "react-native-splash-screen";
import { useDispatch, useSelector } from "react-redux";
import Welcome from "../../components/Welcome";
import { ImageContext } from "../../containers/context/context";
import { NetworkContext } from "../../containers/context/NetworkContext";
import * as DocumentsServices from "../../services/DocumentsServices";
import { STORED_PAGE_STATE } from "../../store/actions/home/types";
import styles from "../styles/documentsStyle";
import { isIphoneX } from "../styles/iPhoneStyles";
import DocumentsMiddleView from "./DocumentsMiddleView";
import DocumentsListView from "./DocumentsListView";
import { useNavigation } from "@react-navigation/native";
import DividerComponent from "../../containers/Payment/Components/DividerComponent";
import HeadertitleComponent from "../../containers/Payment/Components/HeaderTitleComponent";
import { MenuNavigationProp } from "./Utils/types";

const isiPhoneLarge = isIphoneX();
const { height } = Dimensions.get("window");

interface Document {
  originationDate: string;
  paidOffDate: string;
  loanAmount: number;
  originalApplNo: string;
}

interface DocumentState {
  pullByApplNo: boolean;
  includeLoanHistory: boolean;
  includePaymentHistory: boolean;
  includeOriginalSchedule: boolean;
  paymentType: string;
  pdfOnly: boolean;
  pdfURL: string;
  pdf: any;
  modalStatus: boolean;
  imageStatus: "iconImage" | "listImage";
  applNo: number;
  htmlContent: any;
  loanHistory: Document[];
}

const Documents: FC = () => {
  const { t } = useTranslation();
  const { isConnected } = useContext(NetworkContext);
  const imageData = useContext(ImageContext);
  const dispatch = useDispatch();
  const navigation = useNavigation<MenuNavigationProp>();

  const token = useSelector((state: any) => state.tokenReducer.token);
  const homeData = useSelector(
    (state: any) => state.homeReducer.storedHomeData
  );

  const [state, setState] = useState<DocumentState>({
    pullByApplNo: true,
    includeLoanHistory: true,
    includePaymentHistory: true,
    includeOriginalSchedule: true,
    paymentType: "s",
    pdfOnly: false,
    pdfURL: "",
    pdf: null,
    modalStatus: false,
    imageStatus: "iconImage",
    applNo: 0,
    htmlContent: null,
    loanHistory: [
      {
        originationDate: "",
        paidOffDate: "",
        loanAmount: 1,
        originalApplNo: "",
      },
    ],
  });

  useEffect(() => {
    SplashScreen.hide();
    const fetchLoanHistory = async () => {
      if (homeData?.accountHeader) {
        try {
          const response = await DocumentsServices.documentFetchHistory(
            token,
            state.includeLoanHistory,
            state.includePaymentHistory
          );
          setState((prev) => ({
            ...prev,
            loanHistory: response.data.accountLoansHistory,
          }));
        } catch (error) {
          console.error("Error fetching loan history:", error);
        }
      }
    };

    fetchLoanHistory();
  }, []);

  const goBack = () => {
    dispatch({ type: STORED_PAGE_STATE, payload: { storedPageState: "Menu" } });
    navigation.goBack();
  };

  const navigateToLoanDocumentView = () => {
    navigation.navigate("LoanDocumentView");
  };

  if (!isConnected) {
    return (
      <ImageBackground
        source={imageData.assets.connectionErrorBG}
        style={styles.noNetworkBackImage}
      />
    );
  }

  return (
    <ImageBackground source={imageData.assets.AppBG} style={styles.backImage}>
      <Welcome />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        style={{ flex: 1, top: 20 }}
      >
        <View style={styles.MainStyle}>
          <HeadertitleComponent title={"documentsTitle"} goBack={goBack} />

          {/* Loan Details Section */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <View>
              <TouchableOpacity onPress={navigateToLoanDocumentView}>
                <View
                  style={{
                    width: Dimensions.get("window").width - 25,
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginVertical: 6,
                  }}
                >
                  <Text
                    color="colorTheme.documentAfterTitleTxt1"
                    fontSize={18}
                    fontFamily="fontBrand.documentCurrentLoan"
                    fontStyle="normal"
                    fontWeight="700"
                  >
                    {t("documentsLoan")}
                  </Text>
                  <View style={{ justifyContent: "center" }}>
                    <Image
                      source={imageData.assets.DocsRightIcon}
                      alt="RightIcon"
                      height={4}
                      width={10}
                      resizeMode="contain"
                      right={2}
                    />
                  </View>
                </View>
              </TouchableOpacity>

              <View
                style={{
                  width: Dimensions.get("window").width - 60,
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginTop: 2,
                  marginVertical: 6,
                }}
              >
                <VStack>
                  <HStack my={2} space={2} alignItems="center">
                    <Text
                      color="colorTheme.documentTitle"
                      fontSize={14}
                      fontFamily="fontBrand.documentLoanOptions"
                      fontStyle="normal"
                      fontWeight="700"
                    >
                      {t("loanDetailsAmount")}:
                    </Text>
                    {homeData?.accountHeader && (
                      <Text
                        color="colorTheme.documentAfterTitleTxt"
                        fontSize={15}
                        fontFamily="fontBrand.documentLoanOptionsDetails"
                        fontStyle="normal"
                        fontWeight="600"
                      >
                        ${" " + homeData.accountHeader.creditLimit.toFixed(2)}
                      </Text>
                    )}
                  </HStack>
                  <HStack space={2} alignItems="center">
                    <Text
                      color="colorTheme.documentTitle"
                      fontSize={14}
                      fontFamily="fontBrand.documentLoanOptions"
                      fontStyle="normal"
                      fontWeight="700"
                    >
                      {t("PaymentDate")}:
                    </Text>
                    {homeData?.accountHeader && (
                      <Text
                        color="colorTheme.documentAfterTitleTxt"
                        fontSize={15}
                        fontFamily="fontBrand.documentLoanOptionsDetails"
                        fontStyle="normal"
                        fontWeight="600"
                      >
                        {Moment(homeData.accountHeader.originationDate).format(
                          "MM/DD/YY"
                        )}
                      </Text>
                    )}
                  </HStack>
                </VStack>

                <VStack mx={2}>
                  <HStack my={2} space={2} alignItems="center">
                    <Text
                      color="colorTheme.documentTitle"
                      fontSize={
                        Platform.OS == "android"
                          ? 14
                          : isiPhoneLarge
                          ? height === 812
                            ? 12
                            : 14
                          : 14
                      }
                      fontFamily="fontBrand.documentLoanOptions"
                      fontStyle="normal"
                      fontWeight="700"
                    >
                      {t("paymentLoanNum")}:
                    </Text>
                    {homeData?.accountHeader && (
                      <Text
                        color="colorTheme.documentAfterTitleTxt"
                        fontSize={14}
                        fontFamily="fontBrand.documentLoanOptionsDetails"
                        fontStyle="normal"
                        fontWeight="600"
                      >
                        {homeData.accountHeader.originalApplNo}
                      </Text>
                    )}
                  </HStack>
                  <HStack space={2} alignItems="center">
                    <Text
                      color="colorTheme.documentTitle"
                      fontSize={14}
                      fontFamily="fontBrand.documentLoanOptions"
                      fontStyle="normal"
                      fontWeight="700"
                    >
                      {t("loanDetailsPayment")}:
                    </Text>
                    {homeData?.accountHeader && (
                      <Text
                        color="colorTheme.documentAfterTitleTxt"
                        fontSize={15}
                        fontFamily="fontBrand.documentLoanOptionsDetails"
                        fontStyle="normal"
                        fontWeight="600"
                      >
                        {homeData.currentFullScheduleInfo.length}
                      </Text>
                    )}
                  </HStack>
                </VStack>
              </View>
              <View style={{ marginVertical: 6 }}>
                <Text
                  color="colorTheme.documentTitle"
                  fontWeight="700"
                  fontSize={15}
                  fontFamily="fontBrand.documentInclude"
                  fontStyle="normal"
                  textTransform="uppercase"
                  my={1}
                >
                  {t("documentsAfterLoan")}
                </Text>
                <Text
                  color="colorTheme.documentAfterTitleTxt"
                  fontSize={13}
                  fontFamily="fontBrand.documentApplication"
                  fontStyle="normal"
                  my={1}
                >
                  {t("documentsApp")}, {t("documentsEle")},
                </Text>
                <Text
                  color="colorTheme.documentAfterTitleTxt"
                  fontSize={13}
                  fontFamily="fontBrand.documentApplication"
                  fontStyle="normal"
                >
                  {t("documentsPrivacy")}, {t("documentsTcpa")}
                </Text>
              </View>
            </View>
          </View>

          <DividerComponent />
          {/* Middle section */}
          <DocumentsMiddleView />

          {/* Lower section */}
          <DocumentsListView
            dataParenttoChild={state.loanHistory}
            navigation={navigation}
          />
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

export default Documents;
