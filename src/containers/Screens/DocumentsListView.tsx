import React, { useContext } from "react";
import { Box, Divider, Image, Text, View } from "native-base";
import { Dimensions, Platform, Pressable } from "react-native";
import Moment from "moment";

import { ImageContext } from "../../containers/context/context";
import { IS_HELP_FULL } from "../../utils/AppUtils";
import styles from "../styles/documentsStyle";
import { isLargeIphone } from "../../containers/styles/iPhoneScreens";

interface Document {
  originationDate: string;
  paidOffDate: string;
  loanAmount: number;
  originalApplNo: string;
}

interface DocumentsListViewProps {
  navigation: {
    navigate: (screen: string) => void;
  };
  dataParenttoChild: Document[];
}

const DocumentsListView: React.FC<DocumentsListViewProps> = ({
  navigation,
  dataParenttoChild,
}) => {
  const imageData = useContext(ImageContext).assets;
  const isiPhoneLarge = isLargeIphone();
  const { height } = Dimensions.get("window");

  const navigateToLoanDocumentView = () => {
    navigation.navigate("LoanDocumentView");
  };

  const renderDocumentItem = (details: Document, index: number) => (
    <Pressable onPress={navigateToLoanDocumentView} key={index}>
      <Box bg="transparent" marginBottom={2}>
        <View flexDirection="row" justifyContent="space-between">
          {/* Number Box */}
          <View
            borderColor="colorTheme.docListBoxBorder"
            style={{
              backgroundColor: "transparent",
              width:
                Platform.OS === "android"
                  ? Dimensions.get("window").width * 0.135
                  : isiPhoneLarge
                  ? Dimensions.get("window").width * 0.145
                  : Dimensions.get("window").width * 0.125,
              height: Dimensions.get("window").height * 0.065,
              justifyContent: "center",
              alignItems: "center",
              borderWidth: 2,
              marginTop: 3,
            }}
          >
            <Text
              color="colorTheme.docListBox"
              style={{ fontSize: 22, fontWeight: "bold" }}
            >
              {index + 1}
            </Text>
          </View>

          {/* Dates Column */}
          <View left={2} style={styles.flexStartAlignment}>
            <View flexDirection="row" style={styles.centerAlignment}>
              <Image
                source={imageData.documentFundedListView}
                alt="document funded"
                resizeMode="contain"
                height={18}
                width={22}
                marginRight={1.5}
                marginBottom={2}
              />
              <Text
                color="colorTheme.documentsListColor"
                marginBottom={2}
                fontSize={17}
                fontFamily="fontBrand.documentLowerSectionTitle"
                fontStyle="normal"
                fontWeight="400"
              >
                {Moment(details.originationDate).format("MM/DD/YYYY")}
              </Text>
            </View>

            <View flexDirection="row" style={styles.centerAlignment}>
              <Image
                source={imageData.documentPayOffListView}
                alt="document payoff"
                resizeMode="contain"
                height={18}
                width={22}
                marginRight={1.5}
              />
              <Text
                color="colorTheme.documentsListColor"
                fontSize={17}
                fontFamily="fontBrand.documentLowerSectionTitle"
                fontStyle="normal"
                fontWeight="400"
              >
                {Moment(details.paidOffDate).format("MM/DD/YYYY")}
              </Text>
            </View>
          </View>

          {/* Loan Info Column */}
          <View left={2} style={styles.flexStartAlignment}>
            <View flexDirection="row" style={styles.centerAlignment}>
              <Image
                source={imageData.documentLoanListView}
                alt="document loan"
                resizeMode="contain"
                height={18}
                width={22}
                marginRight={2}
              />
              <Text
                color="colorTheme.documentAmountTxt"
                fontSize={17}
                fontFamily="fontBrand.documentLowerSectionLoanAmount"
                fontStyle="normal"
                fontWeight="700"
              >
                ${details.loanAmount.toFixed(2)}
              </Text>
            </View>

            <View
              flexDirection="row"
              marginTop={2}
              style={styles.centerAlignment}
            >
              <Image
                source={imageData.documentLoanNumListView}
                alt="document loan number"
                resizeMode="contain"
                height={18}
                width={22}
                marginRight={1}
              />
              <Text
                color="colorTheme.documentsListColor"
                fontSize={IS_HELP_FULL ? 17 : 15}
                fontFamily="fontBrand.documentLowerSectionTitle"
                fontStyle="normal"
                marginLeft={1}
                fontWeight="400"
              >
                {details.originalApplNo}
              </Text>
            </View>
          </View>

          {/* Chevron Icon */}
          <View style={styles.centerAlignment} left={2}>
            <Image
              source={imageData.ChevronRightIcon}
              alt="chevron right"
              height={4}
              width={14}
              resizeMode="contain"
            />
          </View>
        </View>

        <Divider
          width={"103%"}
          style={{ height: height * 0.0015 }}
          marginTop={4}
          marginLeft={-1}
          backgroundColor="colorTheme.dividerColor"
        />
      </Box>
    </Pressable>
  );

  return (
    <View marginTop={8} paddingBottom={120} zIndex={-1}>
      {dataParenttoChild?.map(renderDocumentItem)}
    </View>
  );
};

export default DocumentsListView;
