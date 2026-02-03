import React, { useState, useContext } from "react";
import { HStack, Image, Text, VStack } from "native-base";
import { useTranslation } from "react-i18next";
import { Dimensions, TouchableOpacity, View, StyleSheet } from "react-native";
import { ImageContext } from "../../containers/context/context";
import styles from "../styles/documentsStyle";
import { IS_FAST_FUND, IS_HELP_FULL, IS_LEVEL_UP } from "../../utils/AppUtils";

const DocumentsMiddleView: React.FC = () => {
  const { t } = useTranslation();
  const imageData = useContext(ImageContext).assets;
  const [state, setState] = useState({
    pullByApplNo: true,
    includeLoanHistory: true,
    includePaymentHistory: true,
    includeOriginalSchedule: true,
    pdfOnly: true,
    pdfURL: "",
    pdf: null,
    modalStatus: false,
    imageStatus: "listImage" as "listImage" | "iconImage",
  });

  const toggleImageStatus = () => {
    setState((prev) => ({
      ...prev,
      imageStatus: prev.imageStatus === "listImage" ? "iconImage" : "listImage",
    }));
  };

  const getBackgroundColor = () => {
    if (IS_FAST_FUND) return "#fff";
    if (IS_HELP_FULL) return "#004262";
    if (IS_LEVEL_UP) return "#1E4547";

    return "#13231b";
  };

  const renderHeader = () => (
    <View>
      <VStack>
        <Text
          style={[styles.NextHeadingStyle]}
          fontFamily="fontBrand.documentLoanHistory"
          fontStyle="normal"
          fontWeight="700"
          color="colorTheme.documentTitle"
        >
          {t("documentsHistory")}
        </Text>

        <Text
          style={styles.NextStyle}
          fontFamily="fontBrand.documentPreviousLoan"
          fontStyle="normal"
          fontWeight="400"
          color="colorTheme.documentAfterTitleTxt1"
        >
          {t("documentsOld")}
        </Text>
      </VStack>
    </View>
  );

  const renderCollapsedView = () => (
    <TouchableOpacity onPress={toggleImageStatus}>
      {state.imageStatus === "iconImage" && (
        <View
          style={{
            backgroundColor: getBackgroundColor(),
            alignItems: "center",
          }}
        >
          <Image
            source={imageData.InactiveIconTray}
            alt="InactiveIconTray"
            style={localStyles.inactiveTrayImage}
          />
        </View>
      )}
    </TouchableOpacity>
  );

  const renderExpandedView = () => (
    <TouchableOpacity onPress={toggleImageStatus}>
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <View
          style={{ flexDirection: "row", alignItems: "center", padding: 10 }}
        >
          <HStack space={2}>
            <Image
              source={imageData.ActiveIconTray}
              alt="ActiveIconTray"
              style={localStyles.activeTrayImage}
            />
          </HStack>
        </View>
      </View>

      <VStack>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-evenly",
            alignItems: "flex-start",
            marginTop: 2,
            paddingBottom: 10,
          }}
        >
          <VStack>
            <IconTextRow
              image={imageData.documentLoanCount}
              altText="documentLoanCount"
              text={t("loanCount")}
            />
            <IconTextRow
              image={imageData.documentFunded}
              altText="documentFunded"
              text={t("PaymentDate")}
              textTransform="capitalize"
            />
            <IconTextRow
              image={imageData.documentLoan}
              altText="documentLoan"
              text={t("loanScheduleLoan")}
              textTransform="capitalize"
            />
          </VStack>
          <VStack>
            <IconTextRow
              image={imageData.documentPayOff}
              altText="documentPayOff"
              text={t("payoffDate")}
            />
            <IconTextRow
              image={imageData.documentLoanNum}
              altText="documentLoanNum"
              text={t("LoanNumber")}
            />
          </VStack>
        </View>
      </VStack>
    </TouchableOpacity>
  );

  const IconTextRow = ({
    image,
    altText,
    text,
    textTransform,
  }: {
    image: any;
    altText: string;
    text: string;
    textTransform?: string;
  }) => (
    <HStack my={1} space={2} alignItems={"center"}>
      <Image source={image} alt={altText} style={localStyles.iconImage} />
      <Text
        color="colorTheme.documentsIconKeyListColor"
        fontSize={14}
        fontFamily="fontBrand.documentIconOptions"
        fontStyle="normal"
        fontWeight="600"
        textTransform={textTransform as any}
      >
        {text}
      </Text>
    </HStack>
  );

  return (
    <View>
      {renderHeader()}

      {/* Collapsible view */}
      <View>
        <View style={[{ backgroundColor: getBackgroundColor() }]}>
          {state.imageStatus === "listImage"
            ? renderExpandedView()
            : renderCollapsedView()}
        </View>
      </View>
    </View>
  );
};

const localStyles = StyleSheet.create({
  inactiveTrayImage: {
    height: 40,
    width: Dimensions.get("window").width - 53,
    resizeMode: "contain",
  },
  activeTrayImage: {
    height: 30,
    width: Dimensions.get("window").width - 53,
    resizeMode: "contain",
  },
  iconImage: {
    height: 20,
    width: 20,
    resizeMode: "contain",
  },
});

export default DocumentsMiddleView;
