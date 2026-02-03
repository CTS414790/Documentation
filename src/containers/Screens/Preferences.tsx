import React, { useState, useContext, useCallback } from "react";
import { Checkbox, HStack, Stack, Text, View } from "native-base";

import {
  Image,
  ImageBackground,
  Linking,
  ScrollView,
  TextInput,
  Alert,
  TouchableOpacity,
} from "react-native";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";

import { DynamicAlert } from "../../components/Alert";
import TriStateToggleSwitch from "../../components/TriStateToggleSwitch";
import Welcome from "../../components/Welcome";
import { ImageContext } from "../../containers/context/context";
import { NetworkContext } from "../../containers/context/NetworkContext";
import * as PreferencesServices from "../../services/PreferencesServices";
import {
  STORED_HOME_DATA,
  STORED_PAGE_STATE,
  VALIDATE_UNSAVED_CHANGES,
} from "../../store/actions/home/types";
import { STORED_TOKEN } from "../../store/actions/token/types";
import {
  AlertMyPreferenceColor,
  stayInformTextColor,
  optMeOutText,
} from "../../theme/BackgroundColor";
import {
  privacyPolicyFastFund,
  privacyPolicyLevelUp,
  privacyPolicyMaxlend,
  privacyPolicyHelpful,
} from "../../url_constants/serviceURL";

import {
  emailValidate,
  formatMobileNumber,
  removeFormattingInNumber,
} from "../../utils/validator";
import TACModalView from "../Screens/PreferenceModal";
import styles from "../styles/preferencesStyles";
import ActivePaymentButton from "../../components/ActivePaymentButton";
import { useNavigation } from "@react-navigation/native";
import HeadertitleComponent from "../../containers/Payment/Components/HeaderTitleComponent";
import DividerComponent from "../../containers/Payment/Components/DividerComponent";
import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogContent,
  AlertDialogHeader,
} from "@gluestack-ui/themed";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import { MenuNavigationProp } from "./Utils/types";
import {
  IS_FAST_FUND,
  IS_HELP_FULL,
  IS_LEVEL_UP,
  IS_MAX_LEND,
} from "../../utils/AppUtils";

interface Choice {
  choiceCode: string;
  choiceText: string;
}

const choice2: Choice[] = [
  { choiceCode: "", choiceText: "" },
  { choiceCode: "", choiceText: "" },
];

type ToggleSwitchProps = {
  value: boolean | null;
  onToggle: (value: boolean | null) => void;
};

type AgreementBoxProps = {
  agreementText: string;
  termsText: string;
  documentsText: string;
  andText: string;
  tcpaText?: string;
  smsText?: string;
  privacyText?: string;
  specificsText?: string;
  onPressDocuments: () => void;
  onPressTCPA: () => void;
  onPressSMS?: () => void;
  onPressPrivacy?: () => void;
  phoneNumber?: string;
  mobileNumber?: string;
};

const Preferences: React.FC = () => {
  const { t } = useTranslation();
  const imageData = useContext(ImageContext);
  const network = useContext(NetworkContext);
  const dispatch = useDispatch();
  const navigation = useNavigation<MenuNavigationProp>();
  const cancelRef = React.useRef(null);

  const { homeReducer, tokenReducer, pagestateReducer } = useSelector(
    (state: any) => state
  );
  const { storedHomeData } = homeReducer;

  const [customerEmail, setCustomerEmail] = useState(
    storedHomeData.accountProfile?.custEmail || ""
  );
  const [customerPhoneNumber, setCustomerPhoneNumber] = useState(
    storedHomeData.accountProfile?.phoneNumber || ""
  );
  const [customerMobileNumber, setCustomerMobileNumber] = useState(
    storedHomeData.accountProfile?.mobileNumber || ""
  );
  const [marketingEmailsSwitchValue, setMarketingEmailsSwitchValue] = useState<
    boolean | null
  >(
    storedHomeData.preferences?.allowMarketingEmails === null
      ? true
      : storedHomeData.preferences?.allowMarketingEmails
  );
  const [marketingCallsSwitchValue, setMarketingCallsSwitchValue] = useState<
    boolean | null
  >(storedHomeData.preferences?.allowMarketingCalls);
  const [marketingTextsSwitchValue, setMarketingTextsSwitchValue] = useState<
    boolean | null
  >(storedHomeData.preferences?.allowMarketingTexts);
  const [servicingTextsSwitchValue, setServicingTextsSwitchValue] = useState<
    boolean | null
  >(storedHomeData.preferences?.allowServicingTexts);
  const [isOpen, setIsOpen] = useState(false);
  const [toggleValue, setToggleValue] = useState(0);
  const [showMarketingCallsAgreement, setShowMarketingCallsAgreement] =
    useState(false);
  const [showTextingAgreement, setShowTextingAgreement] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [tcpaFlag, setTcpaFlag] = useState(false);
  const [smsFlag, setSmsFlag] = useState(false);
  const [electronicConsent, setElectronicConsent] = useState(false);
  const [check, setCheck] = useState(
    storedHomeData.accountProfile?.mobileNumber ===
      storedHomeData.accountProfile?.phoneNumber ||
      storedHomeData.accountProfile?.mobileNumber === ""
  );
  const [btnName] = useState("SAVE CHANGES");

  const updateSavedChangesState = (value: boolean) => {
    dispatch({ type: VALIDATE_UNSAVED_CHANGES, payload: { value } });
  };

  const updatePageState = (storedPageState: any) => {
    dispatch({ type: STORED_PAGE_STATE, payload: { storedPageState } });
  };

  const updateHomeData = (storedHomeData) => {
    dispatch({ type: STORED_HOME_DATA, payload: { storedHomeData } });
  };

  const updateToken = (token) => {
    dispatch({ type: STORED_TOKEN, payload: { token } });
  };

  const handelModal = useCallback((action: boolean) => {
    setModalVisible(action);
  }, []);

  const toggleMarketingEmailsSwitch = useCallback(
    (value: boolean | null) => {
      if (!value && marketingEmailsSwitchValue !== null) {
        if (marketingEmailsSwitchValue) {
          updateSavedChangesState(true);
          setIsOpen(true);
          setMarketingEmailsSwitchValue(value);
          setToggleValue(1);
        }
      } else {
        updateSavedChangesState(true);
        setMarketingEmailsSwitchValue(value);
      }
    },
    [marketingEmailsSwitchValue, updateSavedChangesState]
  );

  const toggleMarketingCallsSwitch = useCallback(
    (value: boolean | null) => {
      if (!value && marketingCallsSwitchValue !== null) {
        if (marketingCallsSwitchValue) {
          updateSavedChangesState(true);
          setIsOpen(true);
          setMarketingCallsSwitchValue(value);
          setToggleValue(2);
        }
      } else {
        updateSavedChangesState(true);
        setMarketingCallsSwitchValue(value);
      }
    },
    [marketingCallsSwitchValue, updateSavedChangesState]
  );

  const toggleMarketingTextsSwitch = useCallback(
    (value: boolean | null) => {
      updateSavedChangesState(true);
      if (!value && marketingTextsSwitchValue !== null) {
        if (marketingTextsSwitchValue) {
          setIsOpen(true);
          setMarketingTextsSwitchValue(value);
          setToggleValue(3);
        }
      } else {
        if (value === true) {
          if (
            !check &&
            (customerMobileNumber === "" || customerMobileNumber === null)
          ) {
            DynamicAlert("", t("AlertMessages.cellNumberReq"));
            return;
          }
        }
        setMarketingTextsSwitchValue(value);
      }
    },
    [
      check,
      customerMobileNumber,
      marketingTextsSwitchValue,
      t,
      updateSavedChangesState,
    ]
  );

  const toggleServicingTextsSwitch = useCallback(
    (value: boolean | null) => {
      updateSavedChangesState(true);
      if (!value && servicingTextsSwitchValue !== null) {
        if (servicingTextsSwitchValue) {
          setIsOpen(true);
          setServicingTextsSwitchValue(value);
          setToggleValue(4);
        }
      } else {
        if (value === true) {
          if (
            !check &&
            (customerMobileNumber === "" || customerMobileNumber === null)
          ) {
            DynamicAlert("", t("AlertMessages.cellNumberReq"));
            return;
          }
        }
        setServicingTextsSwitchValue(value);
      }
    },
    [
      check,
      customerMobileNumber,
      servicingTextsSwitchValue,
      t,
      updateSavedChangesState,
    ]
  );

  const ValidateForm = useCallback(() => {
    setIsFormValid(false);
    if (!emailValidate(customerEmail)) {
      DynamicAlert("", t("AlertMessages.enterEmail"));
      return;
    }

    if (customerPhoneNumber.length < 10) {
      DynamicAlert("", t("AlertMessages.phoneNumberReq"));
      return;
    }

    if (check === false && customerMobileNumber.length < 10) {
      DynamicAlert("", t("AlertMessages.cellNumberReq"));
      return;
    }
    if (customerPhoneNumber === "" || customerPhoneNumber === null) {
      setCustomerPhoneNumber(storedHomeData.accountProfile?.phoneNumber);
      DynamicAlert("", t("AlertMessages.phoneNumberReq"));
      return;
    }

    setIsFormValid(true);
  }, [
    check,
    customerEmail,
    customerMobileNumber,
    customerPhoneNumber,
    storedHomeData.accountProfile?.phoneNumber,
    t,
  ]);

  const updatePreferences = useCallback(async () => {
    ValidateForm();
    if (!isFormValid) return;

    const response = await PreferencesServices.custPreferencesUpdateProfile(
      tokenReducer.token,
      customerEmail,
      customerMobileNumber?.trim() || "",
      customerPhoneNumber?.trim() || null,
      marketingEmailsSwitchValue,
      marketingCallsSwitchValue,
      marketingTextsSwitchValue,
      servicingTextsSwitchValue
    );

    if (response) {
      updateToken(response.data.tokenToUse);
      const updatedHomeData = { ...storedHomeData };
      updatedHomeData.accountProfile.custEmail = customerEmail;
      updatedHomeData.accountProfile.mobileNumber = customerMobileNumber;
      updatedHomeData.accountProfile.phoneNumber = customerPhoneNumber;
      updatedHomeData.preferences.allowMarketingEmails =
        marketingEmailsSwitchValue;
      updatedHomeData.preferences.allowMarketingCalls =
        marketingCallsSwitchValue;
      updatedHomeData.preferences.allowMarketingTexts =
        marketingTextsSwitchValue;
      updatedHomeData.preferences.allowServicingTexts =
        servicingTextsSwitchValue;
      updateHomeData(updatedHomeData);

      DynamicAlert(
        "",
        response.data.status
          ? t("AlertMessages.successPreferencesUpdate")
          : t("AlertMessages.failedPreferencesUpdate")
      );
    }
    updateSavedChangesState(false);
  }, [
    ValidateForm,
    isFormValid,
    tokenReducer.token,
    customerEmail,
    customerMobileNumber,
    customerPhoneNumber,
    marketingEmailsSwitchValue,
    marketingCallsSwitchValue,
    marketingTextsSwitchValue,
    servicingTextsSwitchValue,
    storedHomeData,
    updateToken,
    updateHomeData,
    updateSavedChangesState,
    t,
  ]);

  const handleSave = useCallback(() => {
    updatePreferences();
  }, [updatePreferences]);

  const onClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  const stayInformed = useCallback(() => {
    switch (toggleValue) {
      case 1:
        setMarketingEmailsSwitchValue(true);
        break;
      case 2:
        setMarketingCallsSwitchValue(true);
        break;
      case 3:
        setMarketingTextsSwitchValue(true);
        setCustomerMobileNumber(storedHomeData.accountProfile?.mobileNumber);
        break;
      case 4:
        setServicingTextsSwitchValue(true);
        setCustomerMobileNumber(storedHomeData.accountProfile?.mobileNumber);
        break;
    }
    setIsOpen(false);
    setToggleValue(0);
  }, [toggleValue]);

  const optMeOut = useCallback(() => {
    switch (toggleValue) {
      case 1:
        setMarketingEmailsSwitchValue(false);
        break;
      case 2:
        setMarketingCallsSwitchValue(false);
        break;
      case 3:
        setMarketingTextsSwitchValue(false);
        if (
          !check &&
          (customerMobileNumber === "" || customerMobileNumber === null)
        ) {
          setServicingTextsSwitchValue(false);
        }
        break;
      case 4:
        setServicingTextsSwitchValue(false);
        break;
    }
    setIsOpen(false);
    setToggleValue(0);
  }, [toggleValue]);

  const editEmailAddress = useCallback(() => {
    if (customerEmail === "") {
      DynamicAlert("", t("AlertMessages.endValidateEmail"));
      setCustomerEmail(storedHomeData.accountProfile?.custEmail);
    } else if (!emailValidate(customerEmail)) {
      DynamicAlert("", t("AlertMessages.enterEmail"));
      setCustomerEmail("");
    } else {
      setCustomerEmail(customerEmail);
    }
  }, [customerEmail, storedHomeData.accountProfile?.custEmail, t]);

  const editCustomerNumber = useCallback(() => {
    if (customerPhoneNumber === "" && customerMobileNumber === "") {
      DynamicAlert("", t("AlertMessages.leastOneNumber"));
      setCustomerPhoneNumber(storedHomeData.accountProfile?.phoneNumber);
    } else if (customerPhoneNumber.length < 10) {
      DynamicAlert("", t("AlertMessages.phoneNumberReq"));
    } else {
      setCustomerPhoneNumber(customerPhoneNumber);
    }
  }, [
    customerPhoneNumber,
    customerMobileNumber,
    storedHomeData.accountProfile?.phoneNumber,
    t,
  ]);

  const editCustomerMobileNumber = useCallback(() => {
    if (
      (marketingTextsSwitchValue === true ||
        servicingTextsSwitchValue === true) &&
      (customerMobileNumber === "" || customerMobileNumber === null)
    ) {
      setIsOpen(true);
      setToggleValue(3);
    }

    if (customerMobileNumber === "" && customerPhoneNumber === "") {
      DynamicAlert("", t("AlertMessages.leastOneNumber"));
      if (customerPhoneNumber === "") {
        setCustomerMobileNumber(storedHomeData.accountProfile?.mobileNumber);
      } else if (customerMobileNumber.length < 10) {
        DynamicAlert("", t("AlertMessages.cellNumberReq"));
      } else {
        setCustomerMobileNumber(customerMobileNumber);
      }
    } else {
      setCustomerMobileNumber(customerMobileNumber);
    }
  }, [
    marketingTextsSwitchValue,
    servicingTextsSwitchValue,
    customerMobileNumber,
    customerPhoneNumber,
    storedHomeData.accountProfile?.mobileNumber,
    t,
  ]);

  const gotoSMSTermsandConditions = useCallback(() => {
    setTcpaFlag(false);
    setSmsFlag(true);
    setElectronicConsent(false);
    handelModal(true);
  }, [handelModal]);

  const gotoTCPATermsandConditions = useCallback(() => {
    setTcpaFlag(true);
    setSmsFlag(false);
    setElectronicConsent(false);
    handelModal(true);
  }, [handelModal]);

  const gotoElectronicConsent = useCallback(() => {
    setElectronicConsent(true);
    setTcpaFlag(false);
    setSmsFlag(false);
    handelModal(true);
  }, [handelModal]);

  const checkBoxClicked = useCallback(
    (value: boolean) => {
      if (value) {
        setCustomerMobileNumber(customerPhoneNumber);
      } else {
        if (
          storedHomeData.accountProfile?.mobileNumber ===
          storedHomeData.accountProfile?.phoneNumber
        ) {
          setCustomerMobileNumber("");
        } else {
          setCustomerMobileNumber(storedHomeData.accountProfile?.mobileNumber);
        }
      }
      updateSavedChangesState(true);
      setCheck(!check);
    },
    [
      check,
      customerPhoneNumber,
      storedHomeData.accountProfile?.mobileNumber,
      storedHomeData.accountProfile?.phoneNumber,
      updateSavedChangesState,
    ]
  );

  const validateUserEmail = useCallback(
    (text: string) => {
      updateSavedChangesState(true);
      setCustomerEmail(text);
    },
    [updateSavedChangesState]
  );

  const goBack = useCallback(async () => {
    if (pagestateReducer.hasUnsavedChanges) {
      Alert.alert(
        "Leave Page?",
        "Are you sure you want to leave this page? The changes you made will not be saved.",
        [
          { text: "Stay", style: "cancel", onPress: () => {} },
          {
            text: "Leave Page",
            style: "destructive",
            onPress: () => {
              updateSavedChangesState(false);
              navigation.goBack();
              updatePageState("Menu");
            },
          },
        ]
      );
    } else {
      navigation.goBack();
      updatePageState("Menu");
    }
  }, [
    navigation,
    pagestateReducer.hasUnsavedChanges,
    updatePageState,
    updateSavedChangesState,
  ]);

  if (!network.isConnected) {
    return (
      <ImageBackground
        alt="connectionErrorBG"
        source={imageData.assets.connectionErrorBG}
        style={styles.noNetworkBackImage}
      />
    );
  }

  const renderHeader = () => {
    return (
      <View style={styles.headerOuterView}>
        <Text
          style={styles.font16}
          fontFamily="fontBrand.preferenceCommu"
          fontWeight="300"
          fontStyle="italic"
          color="colorTheme.preferenceText"
          textAlign={"center"}
        >
          {t("communicate")}
        </Text>
        <Text
          style={styles.font14}
          textTransform="uppercase"
          fontFamily="fontBrand.preferenceStayUp"
          fontWeight="700"
          fontStyle="normal"
          color="colorTheme.appPreferenceSubColor"
        >
          {t("stayUpToDateLevelUp")}
        </Text>
        <Text
          style={styles.font16}
          fontFamily="fontBrand.preferencePickYour"
          fontWeight="400"
          fontStyle="normal"
          color="colorTheme.pickPreferenceColor"
        >
          {t("pickPreferences")}
        </Text>

        <TouchableOpacity
          activeOpacity={0.5}
          onPress={handleSave}
          style={styles.centerAlign}
        >
          <ActivePaymentButton fromParent={btnName} />
        </TouchableOpacity>

        <DividerComponent />
      </View>
    );
  };
  const renderEmailSection = () => {
    return (
      <>
        <Text
          style={styles.headingTextStyle}
          fontFamily="fontBrand.preferenceDetailsTitle"
          fontWeight="700"
          fontStyle="normal"
          color="colorTheme.appPreferenceSubColor"
        >
          {t("mainEmailAddress")}
        </Text>

        <TextInput
          style={styles.userInputText}
          autoCapitalize="none"
          keyboardType={"email-address"}
          placeholder={customerEmail}
          onChangeText={validateUserEmail}
          onEndEditing={editEmailAddress}
          value={customerEmail}
          maxLength={100}
          selectionColor={"white"}
        />

        {/* Email Messages Toggle */}
        <View style={[{ marginTop: 20, marginBottom: 20 }, styles.toggleRow]}>
          <Text
            style={styles.headingTextStyle}
            fontFamily="fontBrand.preferenceDetailsTitle"
            fontWeight="700"
            fontStyle="normal"
            color="colorTheme.appPreferenceSubColor"
          >
            {t("emailMessages")}
          </Text>

          <ToggleSwitch
            value={marketingEmailsSwitchValue}
            onToggle={toggleMarketingEmailsSwitch}
          />
        </View>

        <Text
          style={{ fontSize: 14, marginTop: 4 }}
          fontFamily="fontBrand.preferenceDetails"
          fontWeight="400"
          fontStyle="normal"
          color="colorTheme.preferenceText"
        >
          {t("marketingEmails")}
        </Text>

        <DividerComponent opacity={0.5} />
      </>
    );
  };

  const renderPhoneSection = () => {
    return (
      <>
        <Text
          style={styles.headingTextStyle}
          fontFamily="fontBrand.preferenceDetailsTitle"
          fontWeight="700"
          fontStyle="normal"
          color="colorTheme.appPreferenceSubColor"
        >
          {t("phonenumbers")}
        </Text>

        <View style={styles.alignmentRow}>
          <Text
            style={styles.font14}
            fontFamily="fontBrand.preferenceDetails"
            fontWeight="400"
            fontStyle="normal"
            color="colorTheme.preferenceText"
          >
            {t("main")}
          </Text>

          <HStack mx={4} space={2}>
            <View style={styles.checkboxContainer}>
              <Checkbox
                colorScheme={
                  IS_FAST_FUND ? "orange" : IS_HELP_FULL ? "blue" : "green"
                }
                accessibilityLabel="checkbox"
                isChecked={check}
                onChange={checkBoxClicked}
                size="sm"
                style={styles.checkboxSize}
                opacity={IS_FAST_FUND && !check ? 0 : 1}
                value={""}
              />
            </View>
            <Text
              style={styles.font14}
              fontFamily="fontBrand.preferenceDetails"
              fontWeight="400"
              fontStyle="normal"
              color="colorTheme.preferenceText"
            >
              {t("myCell")}
            </Text>
          </HStack>
        </View>

        <TextInput
          style={styles.userInputText}
          autoCapitalize="none"
          keyboardType={"numeric"}
          placeholder={
            storedHomeData.accountProfile?.phoneNumber != null &&
            storedHomeData.accountProfile?.phoneNumber.trim().length > 0
              ? customerPhoneNumber
              : "N/A"
          }
          onChangeText={(text) => {
            updateSavedChangesState(true);
            setCustomerPhoneNumber(removeFormattingInNumber(text));
          }}
          onEndEditing={editCustomerNumber}
          value={formatMobileNumber(customerPhoneNumber)}
          maxLength={12}
          selectionColor={"white"}
        />

        {!check && (
          <>
            <Text
              style={[styles.font14, { marginTop: 5 }]}
              fontFamily="fontBrand.preferenceDetails"
              fontWeight="400"
              fontStyle="normal"
              color="colorTheme.preferenceText"
            >
              {t("cell")}
            </Text>
            <TextInput
              style={styles.userInputText}
              autoCapitalize="none"
              keyboardType={"numeric"}
              placeholder={customerMobileNumber}
              onChangeText={(text) => {
                updateSavedChangesState(true);
                setCustomerMobileNumber(removeFormattingInNumber(text));
              }}
              onEndEditing={editCustomerMobileNumber}
              value={formatMobileNumber(customerMobileNumber)}
              maxLength={12}
              selectionColor={"white"}
            />
          </>
        )}

        <DividerComponent opacity={0.5} />
      </>
    );
  };

  const renderTextingSection = () => {
    return (
      <>
        <Text
          style={styles.headingTextStyle}
          fontFamily="fontBrand.preferenceDetailsTitle"
          fontWeight="700"
          fontStyle="normal"
          color="colorTheme.appPreferenceSubColor"
        >
          {t("textMessages")}
        </Text>
        <View style={styles.alignmentRow}>
          <Text
            style={styles.hyperLink}
            color={
              showTextingAgreement
                ? "colorTheme.appPreferenceSubColor"
                : "colorTheme.preferenceText"
            }
            fontFamily="fontBrand.preferenceAgreement"
            fontWeight="400"
            fontStyle="italic"
            onPress={() => {
              setShowTextingAgreement(!showTextingAgreement);
              setShowMarketingCallsAgreement(false);
            }}
          >
            {t("textingAgreement")}
          </Text>
          <TouchableOpacity
            onPress={() => {
              setShowTextingAgreement(!showTextingAgreement);
              setShowMarketingCallsAgreement(false);
            }}
          >
            <Image
              alt="showTextingAgreement"
              source={
                showTextingAgreement
                  ? imageData.assets.ChevronUpIcon
                  : imageData.assets.arrowDown
              }
              style={styles.arrowIcon}
            />
          </TouchableOpacity>
        </View>

        {showTextingAgreement && (
          <AgreementBox
            agreementText={t("Agreement2")}
            termsText={t("agree")}
            documentsText={t("documentsEle")}
            andText={t("and")}
            tcpaText={t("tcpa")}
            smsText={t("sms")}
            privacyText={t("privacyPolicy")}
            specificsText={t("specifics")}
            onPressDocuments={gotoElectronicConsent}
            onPressTCPA={gotoTCPATermsandConditions}
            onPressSMS={gotoSMSTermsandConditions}
            onPressPrivacy={() =>
              Linking.openURL(
                IS_MAX_LEND
                  ? privacyPolicyMaxlend
                  : IS_FAST_FUND
                  ? privacyPolicyFastFund
                  : IS_LEVEL_UP
                  ? privacyPolicyLevelUp
                  : privacyPolicyHelpful
              )
            }
            mobileNumber={
              storedHomeData.accountProfile?.mobileNumber !== "" &&
              storedHomeData.accountProfile?.mobileNumber !== null
                ? storedHomeData.accountProfile?.phoneNumber ===
                  storedHomeData.accountProfile?.mobileNumber
                  ? formatMobileNumber(
                      storedHomeData.accountProfile?.phoneNumber
                    )
                  : formatMobileNumber(
                      storedHomeData.accountProfile?.mobileNumber
                    )
                : "N/A"
            }
          />
        )}

        <Text
          style={styles.frequencyText}
          fontFamily="fontBrand.preferenceFooter"
          fontWeight="400"
          fontStyle="italic"
          color="colorTheme.preferenceText"
        >
          {t("frequency")}
        </Text>

        <DividerComponent />

        {/* Account Servicing Toggle */}
        <View style={{ width: "80%", marginLeft: "20%" }}>
          <View style={styles.toggleRow}>
            <Text
              style={styles.subHeadingTextStyle}
              fontFamily="fontBrand.preferenceDetailsTitle"
              fontWeight="700"
              fontStyle="normal"
              color="colorTheme.appPreferenceSubColor"
            >
              {t("accountServicing")}
            </Text>

            <ToggleSwitch
              value={servicingTextsSwitchValue}
              onToggle={toggleServicingTextsSwitch}
            />
          </View>

          <DividerComponent />
          {/* Marketing Toggle */}
          <View style={styles.toggleRow}>
            <Text
              style={styles.subHeadingTextStyle}
              fontFamily="fontBrand.preferenceDetailsTitle"
              fontWeight="700"
              fontStyle="normal"
              color="colorTheme.appPreferenceSubColor"
            >
              {t("marketing")}
            </Text>

            <ToggleSwitch
              value={marketingTextsSwitchValue}
              onToggle={toggleMarketingTextsSwitch}
            />
          </View>
        </View>

        <DividerComponent />
      </>
    );
  };

  const renderMarketingCallsSection = () => {
    return (
      <>
        <View style={styles.toggleRow}>
          <Text
            style={styles.headingTextStyle}
            fontFamily="fontBrand.preferenceDetailsTitle"
            fontWeight="700"
            fontStyle="normal"
            color="colorTheme.appPreferenceSubColor"
          >
            {t("marketingCalls")}
          </Text>

          <ToggleSwitch
            value={marketingCallsSwitchValue}
            onToggle={toggleMarketingCallsSwitch}
          />
        </View>

        <View style={styles.alignmentRow}>
          <Text
            style={styles.hyperLink}
            color={
              showMarketingCallsAgreement
                ? "colorTheme.appPreferenceSubColor"
                : "colorTheme.preferenceText"
            }
            fontFamily="fontBrand.preferenceAgreement"
            fontWeight="400"
            fontStyle="italic"
            onPress={() => {
              setShowMarketingCallsAgreement(!showMarketingCallsAgreement);
              setShowTextingAgreement(false);
            }}
          >
            {t("callingAgreement")}
          </Text>
          <TouchableOpacity
            onPress={() => {
              setShowMarketingCallsAgreement(!showMarketingCallsAgreement);
              setShowTextingAgreement(false);
            }}
          >
            <Image
              alt="showMarketingCallsAgreement"
              source={
                showMarketingCallsAgreement
                  ? imageData.assets.ChevronUpIcon
                  : imageData.assets.arrowDown
              }
              style={styles.arrowIcon}
            />
          </TouchableOpacity>
        </View>
        {showMarketingCallsAgreement && (
          <AgreementBox
            agreementText={t("Agreement1")}
            termsText={t("agree")}
            documentsText={t("documentsEle")}
            andText={t("and")}
            tcpaText={t("tcpaTerms")}
            onPressDocuments={gotoElectronicConsent}
            onPressTCPA={gotoTCPATermsandConditions}
            phoneNumber={formatMobileNumber(customerPhoneNumber)}
            mobileNumber={
              storedHomeData.accountProfile?.mobileNumber !== "" &&
              storedHomeData.accountProfile?.mobileNumber !== null
                ? storedHomeData.accountProfile?.phoneNumber ===
                  storedHomeData.accountProfile?.mobileNumber
                  ? formatMobileNumber(
                      storedHomeData.accountProfile?.phoneNumber
                    )
                  : formatMobileNumber(
                      storedHomeData.accountProfile?.mobileNumber
                    )
                : "N/A"
            }
          />
        )}

        <DividerComponent />
      </>
    );
  };

  const renderAlert = () => {
    return (
      <AlertDialog
        isOpen={isOpen}
        onClose={onClose}
        closeOnOverlayClick={true}
        leastDestructiveRef={cancelRef}
        style={{
          justifyContent: "center",
          marginTop: hp(50),
          margin: 20,
        }}
      >
        <AlertDialogContent
          backgroundColor={AlertMyPreferenceColor}
          justifyContent="center"
        >
          <AlertDialogHeader backgroundColor={AlertMyPreferenceColor}>
            <Text
              fontFamily="fontBrand.preferenceTitle"
              fontWeight="700"
              fontStyle="normal"
              style={styles.HeaderBold}
              color="colorTheme.emailSwitchText"
            >
              {t("AreYouSure")}
            </Text>
          </AlertDialogHeader>

          <AlertDialogBody backgroundColor={AlertMyPreferenceColor}>
            {toggleValue == 1 && (
              <Text
                style={styles.font14}
                fontFamily="fontBrand.preferenceText"
                fontWeight="400"
                fontStyle="italic"
                color="colorTheme.emailSwitchText"
              >
                {t("EmailSwitchText")}
              </Text>
            )}
            {toggleValue == 2 && (
              <Text
                style={styles.font14}
                fontFamily="fontBrand.preferenceText"
                fontWeight="400"
                fontStyle="italic"
                color="colorTheme.emailSwitchText"
              >
                {t("callingDialog")}
              </Text>
            )}
            {(toggleValue == 3 || toggleValue == 4) && (
              <Text
                style={styles.font14}
                fontFamily="fontBrand.preferenceText"
                fontWeight="400"
                fontStyle="italic"
                color="colorTheme.emailSwitchText"
              >
                {t("textingDialog")}
              </Text>
            )}

            <View style={{ height: 20 }}></View>

            <HStack justifyContent="center">
              <TouchableOpacity
                onPress={stayInformed}
                style={styles.stayInformed}
              >
                <View
                  style={[
                    styles.stayInformedButtonContent,
                    IS_MAX_LEND ? styles.maxlendButton : styles.fastFundButton,
                  ]}
                >
                  <Text
                    color={stayInformTextColor}
                    textTransform={"uppercase"}
                    textAlign={"center"}
                    fontSize={14}
                    fontWeight="700"
                    style={IS_MAX_LEND && styles.maxlendButtonText}
                  >
                    {t("stayInform")}
                  </Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.optOutButton}
                onPress={optMeOut}
                ref={cancelRef}
              >
                <View style={styles.optOutButtonContent}>
                  <Image
                    alt="crossIcon"
                    source={imageData.assets.crossIcon}
                    style={styles.crossIcon}
                  />
                  <Text
                    color={optMeOutText}
                    textTransform={"uppercase"}
                    fontSize={14}
                    fontWeight="700"
                    textDecorationLine="underline"
                  >
                    {t("optMeOut")}
                  </Text>
                </View>
              </TouchableOpacity>
            </HStack>
          </AlertDialogBody>
        </AlertDialogContent>
      </AlertDialog>
    );
  };

  return (
    <ImageBackground
      alt="AppBG"
      source={imageData.assets.AppBG}
      style={styles.backImage}
    >
      <Welcome />

      {modalVisible && (
        <TACModalView
          visible={modalVisible}
          tcpa={tcpaFlag}
          sms={smsFlag}
          electronicConsent={electronicConsent}
          handelModal={handelModal}
        />
      )}

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        style={{ flex: 1, top: 20 }}
      >
        <View
          style={{
            marginLeft: 20,
            marginRight: 12,
            flex: 1,
          }}
        >
          <HeadertitleComponent title={"preferences"} goBack={goBack} />

          {renderHeader()}
          {renderEmailSection()}
          {renderPhoneSection()}
          {renderMarketingCallsSection()}
          {renderTextingSection()}

          <Text
            style={styles.consentText}
            fontFamily="fontBrand.preferenceFooter"
            fontWeight="400"
            fontStyle="italic"
            color="colorTheme.preferenceText"
          >
            {t("consent")}
          </Text>

          <TouchableOpacity
            activeOpacity={0.5}
            onPress={handleSave}
            style={styles.centerAlign}
          >
            <ActivePaymentButton fromParent={btnName} />
          </TouchableOpacity>
        </View>

        <View marginBottom={40} />
      </ScrollView>
      {renderAlert()}
    </ImageBackground>
  );
};

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ value, onToggle }) => {
  return (
    <View style={styles.switchSelectorStyle}>
      <Text style={styles.textSwitch}>No</Text>
      <TriStateToggleSwitch
        barHeight={22}
        switchWidth={22}
        switchHeight={22}
        value={value || null}
        onValueChange={onToggle}
      />
      <Text style={styles.textSwitch}>Yes</Text>
    </View>
  );
};

const AgreementBox: React.FC<AgreementBoxProps> = ({
  agreementText,
  termsText,
  documentsText,
  andText,
  tcpaText,
  smsText,
  privacyText,
  specificsText,
  onPressDocuments,
  onPressTCPA,
  onPressSMS,
  onPressPrivacy,
  phoneNumber,
  mobileNumber,
}) => (
  <View>
    <Text
      style={styles.agreementStyle}
      fontFamily="fontBrand.preferenceAgreementDetails1"
      fontWeight="400"
      fontStyle="normal"
      color="colorTheme.preferenceText"
    >
      {agreementText}
      {"\n\n\n"}
      <Stack>
        <Text
          style={styles.termsText}
          fontFamily="fontBrand.preferenceAgreementDetails2"
          fontWeight="600"
          fontStyle="italic"
          color="colorTheme.preferenceText"
        >
          {termsText}{" "}
          <Text
            style={styles.hyperLink}
            fontFamily="fontBrand.preferenceAgreementDetails2"
            fontWeight="600"
            fontStyle="italic"
            color="colorTheme.appPreferenceSubColor"
            onPress={onPressDocuments}
          >
            {documentsText}
          </Text>{" "}
          {andText}{" "}
          <Text
            style={styles.hyperLink}
            fontFamily="fontBrand.preferenceAgreementDetails2"
            fontWeight="600"
            marginLeft={10}
            fontStyle="italic"
            color="colorTheme.appPreferenceSubColor"
            onPress={onPressTCPA}
          >
            {"\n"} {tcpaText}
          </Text>
          {smsText && (
            <>
              {" "}
              {andText}{" "}
              <Text
                style={styles.hyperLink}
                fontFamily="fontBrand.preferenceAgreementDetails2"
                fontWeight="600"
                fontStyle="italic"
                color="colorTheme.appPreferenceSubColor"
                onPress={onPressSMS}
              >
                {smsText}
              </Text>
            </>
          )}
          {privacyText && (
            <>
              {" "}
              {andText}{" "}
              <Text
                style={styles.hyperLink}
                fontFamily="fontBrand.preferenceAgreementDetails2"
                fontWeight="600"
                fontStyle="italic"
                color="colorTheme.appPreferenceSubColor"
                onPress={onPressPrivacy}
              >
                {privacyText}
              </Text>
              {specificsText}
            </>
          )}
        </Text>

        {(phoneNumber || mobileNumber) && (
          <View style={styles.phoneNumbersContainer}>
            <View style={styles.phoneNumbersColumn}>
              {phoneNumber && (
                <View style={{ marginVertical: 5 }}>
                  <Text
                    color="colorTheme.preferenceText"
                    fontFamily="fontBrand.preferenceAgreeMainCell"
                  >
                    {"Main: "}
                    <Text
                      color="colorTheme.appPreferenceColor"
                      fontFamily="fontBrand.preferenceAgreeMainCell"
                    >
                      {phoneNumber}
                    </Text>
                  </Text>
                </View>
              )}
              {mobileNumber && (
                <View style={{ marginVertical: 5 }}>
                  <Text
                    color="colorTheme.preferenceText"
                    fontFamily="fontBrand.preferenceAgreeMainCell"
                  >
                    {"Cell:   "}
                    <Text
                      color="colorTheme.appPreferenceColor"
                      fontFamily="fontBrand.preferenceAgreeMainCell"
                    >
                      {mobileNumber}
                    </Text>
                  </Text>
                </View>
              )}
            </View>
          </View>
        )}
      </Stack>
    </Text>
  </View>
);

export default Preferences;
