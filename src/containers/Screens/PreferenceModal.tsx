import React, { useContext, useMemo } from 'react';
import {
  ActivityIndicator,
  Image,
  Modal,
  Pressable,
  View,
} from 'react-native';
import { WebView } from 'react-native-webview';
import { ImageContext } from '../../containers/context/context';
import DeviceInfo from 'react-native-device-info';
import styles from '../styles/preferencesStyles';
import {
  maxlendBundleId,
  levelUpBundleId,
  fastFundBundleId,
  helpFulBundleId,
} from '../../utils/constant';
import {
  FastFundSMS,
  FastFundTCPA,
  FastFundElectronicConsent,
  LevelUpElectronicConsent,
  LevelUpSMS,
  LevelUpTCPA,
  MaxLendElectronicConsent,
  MaxLendSMS,
  MaxLendTCPA,
  HFLElectronicConsent,
  HFLSMS,
  HFLTCPA,
} from '../data/PreferenceConsentData';

interface TACModalViewProps {
  visible: boolean;
  handelModal: (visible: boolean) => void;
  tcpa?: boolean;
  sms?: boolean;
  electronicConsent?: boolean;
}

const TACModalView: React.FC<TACModalViewProps> = ({
  visible,
  handelModal,
  tcpa,
  sms,
  electronicConsent,
}) => {
  const { assets: imageData } = useContext(ImageContext);
  const bundleId = DeviceInfo.getBundleId();

  const htmlLink = useMemo(() => {
    switch (bundleId) {
      case maxlendBundleId:
        if (tcpa) return MaxLendTCPA;
        if (sms) return MaxLendSMS;
        if (electronicConsent) return MaxLendElectronicConsent;
        break;
      case levelUpBundleId:
        if (tcpa) return LevelUpTCPA;
        if (sms) return LevelUpSMS;
        if (electronicConsent) return LevelUpElectronicConsent;
        break;
      case fastFundBundleId:
        if (tcpa) return FastFundTCPA;
        if (sms) return FastFundSMS;
        if (electronicConsent) return FastFundElectronicConsent;
        break;
      case helpFulBundleId:
        if (tcpa) return HFLTCPA;
        if (sms) return HFLSMS;
        if (electronicConsent) return HFLElectronicConsent;
        break;
      default:
        return '';
    }
    return '';
  }, [bundleId, tcpa, sms, electronicConsent]);

  const cancelModalVisible = () => {
    handelModal(false);
  };

  const renderLoadingIndicator = () => (
    <ActivityIndicator
      color="#009688"
      size="large"
      style={styles.ActivityIndicatorStyle}
    />
  );

  return (
    <View style={styles.centeredView}>
      <Modal animationType="slide" transparent={true} visible={visible}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Pressable
              style={styles.buttonClose}
              onPress={cancelModalVisible}
              accessibilityLabel="Close modal"
            >
              <Image
                source={imageData.CloseBlack}
                style={{ width: 20, height: 20 }}
                accessibilityIgnoresInvertColors
              />
            </Pressable>
            <WebView
              originWhitelist={['*']}
              source={{ html: htmlLink }}
              style={{ width: 320 }}
              renderLoading={renderLoadingIndicator}
              startInLoadingState={true}
              onShouldStartLoadWithRequest={(event) =>
                event.url === 'about:blank'
              }
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default TACModalView;