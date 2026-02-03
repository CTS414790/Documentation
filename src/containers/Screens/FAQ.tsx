import React, { useContext } from "react";
import { ScrollView } from "native-base";
import { ImageBackground, View } from "react-native";
import { WebView } from "react-native-webview";
import { useDispatch } from "react-redux";
import Welcome from "../../components/Welcome";
import { ImageContext } from "../../containers/context/context";
import { NetworkContext } from "../../containers/context/NetworkContext";
import { STORED_PAGE_STATE } from "../../store/actions/home/types";
import {
  faqLinkLevelUp,
  faqLinkMaxlend,
  faqLinkFastFund,
  faqLinkHelpFul,
} from "../../url_constants/serviceURL";

import styles from "../styles/faqStyle";
import { useNavigation } from "@react-navigation/native";
import HeadertitleComponent from "../../containers/Payment/Components/HeaderTitleComponent";
import { MenuNavigationProp } from "./Utils/types";
import { IS_FAST_FUND, IS_LEVEL_UP, IS_MAX_LEND } from "../../utils/AppUtils";

const FAQ: React.FC = () => {
  const dispatch = useDispatch();
  const imageData = useContext(ImageContext);
  const network = useContext(NetworkContext);
  const navigation = useNavigation<MenuNavigationProp>();

  const goBack = () => {
    navigation.goBack();
    dispatch({ type: STORED_PAGE_STATE, payload: { storedPageState: "Menu" } });
  };

  const getFaqLink = () => {
    if (IS_MAX_LEND) return faqLinkMaxlend;
    if (IS_LEVEL_UP) return faqLinkLevelUp;
    if (IS_FAST_FUND) return faqLinkFastFund;
    return faqLinkHelpFul;
  };

  if (!network.isConnected) {
    return (
      <ImageBackground
        alt="connectionErrorBG"
        source={imageData.assets.connectionErrorBG}
        style={[styles.noNetworkBackImage, styles.container]}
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
        <View style={{ marginLeft: 12, marginRight: 12, flex: 1 }}>
          <HeadertitleComponent title={"FAQ"} goBack={goBack} />
          <View style={styles.webView}>
            <WebView
              cacheEnabled={false}
              source={{ uri: getFaqLink() }}
              startInLoadingState
              nestedScrollEnabled
            />
          </View>
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

export default FAQ;
