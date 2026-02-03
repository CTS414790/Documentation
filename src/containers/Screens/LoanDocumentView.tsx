import React, { useState, useEffect } from "react";
import { StyleSheet } from "react-native";
import { WebView } from "react-native-webview";
import { useSelector } from "react-redux";
import * as DocumentsServices from "../../services/DocumentsServices";

const LoanDocumentView: React.FC = () => {
  const [htmlContent, setHtmlContent] = useState<string>("");
  const [pdfOnly, setPdfOnly] = useState<boolean>(false);

  const { homeReducer, tokenReducer } = useSelector((state: any) => state);
  const paymentType = "s";
  useEffect(() => {
    const fetchDocument = async () => {
      if (homeReducer.storedHomeData?.accountHeader?.applNo) {
        try {
          const documentFetchUrl = await DocumentsServices.documentFetchUrl(
            tokenReducer.token,
            pdfOnly,
            paymentType,
            homeReducer.storedHomeData.accountHeader.customerLoanStatusData
              ?.originalApplNo
          );

          if (documentFetchUrl.data?.documentsData?.[0]?.documentText) {
            setHtmlContent(documentFetchUrl.data.documentsData[0].documentText);
          }
        } catch (error) {
          console.error("Error fetching document:", error);
        }
      }
    };

    fetchDocument();
  }, [homeReducer.storedHomeData, tokenReducer.token, pdfOnly, paymentType]);

  return (
    <WebView
      source={{ html: htmlContent }}
      style={styles.webView}
      onShouldStartLoadWithRequest={(event) => event.url === "about:blank"}
      startInLoadingState={true}
    />
  );
};

const styles = StyleSheet.create({
  webView: {
    flex: 1,
    marginBottom: "25%",
  },
});

export default LoanDocumentView;
