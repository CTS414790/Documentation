import {
  CheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  Select,
  Text,
} from "native-base";
import React, { FC, useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ImageBackground,
  ScrollView,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { DynamicAlert } from "../../components/Alert";
import Welcome from "../../components/Welcome";
import { ImageContext } from "../../containers/context/context";
import { NetworkContext } from "../../containers/context/NetworkContext";
import * as CustomerServices from "../../services/CustomerServices";
import { STORED_PAGE_STATE } from "../../store/actions/home/types";
import {
  CustSerInputStyle,
  LoginInputStyle,
} from "../../theme/BackgroundColor";
import {
  emailValidate,
  formatMobileNumber,
  phoneNumberValidate,
  removeFormattingInNumber,
} from "../../utils/validator";
import styles from "../styles/customerServiceStyles";
import ActivePaymentButton from "../../components/ActivePaymentButton";
import { useNavigation } from "@react-navigation/native";
import HeadertitleComponent from "../../containers/Payment/Components/HeaderTitleComponent";
import DividerComponent from "../../containers/Payment/Components/DividerComponent";
import CustomTextInput from "./CustomComponents/CustomTextInput";
import { MenuNavigationProp, MessageCategory } from "./Utils/types";

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  messageCategory: MessageCategory | "";
  description: string;
  isFormValid: boolean;
  btnName: string;
}

const MAX_LENGTHS = {
  firstName: 30,
  lastName: 30,
  email: 100,
  phoneNumber: 12,
  description: 500,
};

const CustomerService: FC = () => {
  const { t } = useTranslation();
  const { assets: imageData } = useContext(ImageContext);
  const { isConnected } = useContext(NetworkContext);
  const dispatch = useDispatch();
  const token = useSelector((state: any) => state.tokenReducer.token);
  const navigation = useNavigation<MenuNavigationProp>();

  const [formState, setFormState] = useState<FormState>({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    messageCategory: "",
    description: "",
    isFormValid: false,
    btnName: "SUBMIT",
  });

  const updateFormState = (updates: Partial<FormState>) => {
    setFormState((prev) => ({ ...prev, ...updates }));
  };

  const handleSend = async () => {
    if (validateForm()) {
      await submitContactUs();
    }
  };

  const submitContactUs = async () => {
    try {
      const response = await CustomerServices.customerServiceSubmit(
        token,
        formState.firstName,
        formState.lastName,
        formState.email,
        removeFormattingInNumber(formState.phoneNumber),
        formState.messageCategory as MessageCategory,
        formState.description
      );

      if (response?.data?.success) {
        resetForm();
        DynamicAlert("", t("AlertMessages.successContactUS"));
      } else {
        handleSubmissionError(response?.data?.messages?.[0]);
      }
    } catch (error) {
      handleSubmissionError();
    }
  };

  const handleSubmissionError = (message?: string) => {
    resetForm();
    DynamicAlert(message || "", message ? "" : t("AlertMessages.tryAgain"));
  };

  const resetForm = () => {
    updateFormState({
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      messageCategory: "",
      description: "",
    });
  };

  const validateForm = (): boolean => {
    const {
      firstName,
      lastName,
      email,
      phoneNumber,
      messageCategory,
      description,
    } = formState;
    const requiredFields = [
      { value: firstName, message: t("AlertMessages.firstName") },
      { value: lastName, message: t("AlertMessages.lastName") },
      { value: email, message: t("AlertMessages.enterEmail") },
      { value: phoneNumber, message: t("AlertMessages.phoneNumberReq") },
      { value: messageCategory, message: t("AlertMessages.messageCategory") },
      { value: description, message: t("AlertMessages.description") },
    ];

    for (const field of requiredFields) {
      if (!field.value.trim()) {
        DynamicAlert("", field.message);
        return false;
      }
    }

    if (!emailValidate(email)) {
      DynamicAlert("", t("AlertMessages.enterEmail"));
      return false;
    }

    if (!phoneNumberValidate(phoneNumber)) {
      DynamicAlert("", t("AlertMessages.phoneNumberReq"));
      return false;
    }

    return true;
  };

  const onPhoneNumberChangeText = (text: string) => {
    updateFormState({ ...formState, phoneNumber: formatMobileNumber(text) });
  };

  const goBack = () => {
    navigation.goBack();
    dispatch({ type: STORED_PAGE_STATE, payload: { storedPageState: "Menu" } });
  };

  if (!isConnected) {
    return (
      <ImageBackground
        source={imageData.connectionErrorBG}
        style={styles.noNetworkBackImage}
      />
    );
  }

  return (
    <ImageBackground source={imageData.AppBG} style={styles.backImage}>
      <Welcome />
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        style={{ flex: 1, top: 20 }}
      >
        <View style={{ marginLeft: 20, marginRight: 12, flex: 1 }}>
          <HeadertitleComponent title={"customerService"} goBack={goBack} />
          <View style={styles.header2ViewStyle}>
            <Text
              style={styles.HeaderText2}
              fontFamily="fontBrand.csHeader1Title"
              fontWeight="500"
              fontStyle="italic"
              color="colorTheme.appPreferenceSubTitle"
            >
              {t("weHelpYou")}
            </Text>
            <Text
              style={styles.HeaderText3}
              fontFamily="fontBrand.csHeader2Title"
              fontWeight="400"
              fontStyle="normal"
              color="colorTheme.appPreferenceSubColor"
            >
              {t("contactAnytime")}
            </Text>
          </View>

          <DividerComponent />

          <View style={styles.messageStyle}>
            <Text
              style={styles.HeaderText4}
              fontFamily="fontBrand.csMsgTitle"
              fontWeight="700"
              fontStyle="normal"
              color="colorTheme.appPreferenceSubColor"
            >
              {t("sendAMessage")}
            </Text>
          </View>

          <CustomTextInput
            label="firstName"
            value={formState.firstName}
            onChangeText={(text) => updateFormState({ firstName: text })}
            maxlength={MAX_LENGTHS.firstName}
            textColor="colorTheme.appPreferenceSubTitle"
            textStyles={styles.title}
            textInputStyles={[styles.inputStyle, { color: LoginInputStyle }]}
          />

          <CustomTextInput
            label="lastName"
            value={formState.lastName}
            onChangeText={(text) => updateFormState({ lastName: text })}
            maxlength={MAX_LENGTHS.lastName}
            textColor="colorTheme.appPreferenceSubTitle"
            textStyles={styles.title}
            textInputStyles={[styles.inputStyle, { color: LoginInputStyle }]}
          />
          <CustomTextInput
            label="emailCustomer"
            value={formState.email}
            onChangeText={(text) => updateFormState({ email: text })}
            maxlength={MAX_LENGTHS.email}
            textColor="colorTheme.appPreferenceSubTitle"
            textStyles={styles.title}
            textInputStyles={[styles.inputStyle, { color: LoginInputStyle }]}
          />
          <CustomTextInput
            label="phoneNumber"
            keyboardType="numeric"
            value={formState.phoneNumber}
            onChangeText={onPhoneNumberChangeText}
            maxlength={MAX_LENGTHS.phoneNumber}
            textColor="colorTheme.appPreferenceSubTitle"
            textStyles={styles.title}
            textInputStyles={[styles.inputStyle, { color: LoginInputStyle }]}
            textInputPlaceHolderText="###-###-####"
            textinputplaceholderColor={CustSerInputStyle}
          />

          <Text
            style={styles.title}
            fontFamily="fontBrand.csDetailsTitle"
            fontWeight="400"
            fontStyle="normal"
            color="colorTheme.appPreferenceSubTitle"
          >
            {t("messageCategory")}
          </Text>

          <View style={styles.selectionView}>
            <Select
              style={styles.inputStyleDropDown}
              fontSize={14}
              accessibilityLabel="Select message category"
              placeholder="Select"
              placeholderTextColor={CustSerInputStyle}
              bg="transparent"
              borderColor={LoginInputStyle}
              color={LoginInputStyle}
              borderRadius={0}
              _selectedItem={{
                bg: "transparent",
                endIcon: <CheckIcon color={LoginInputStyle} size={6} />,
              }}
              dropdownIcon={
                <ChevronRightIcon size={6} color={LoginInputStyle} />
              }
              dropdownOpenIcon={
                <ChevronDownIcon size={6} color={CustSerInputStyle} />
              }
              dropdownCloseIcon={
                <ChevronRightIcon size={6} color={CustSerInputStyle} />
              }
              variant="outline"
              selectedValue={formState.messageCategory}
              onValueChange={(itemValue) =>
                updateFormState({
                  messageCategory: itemValue as MessageCategory,
                })
              }
            >
              <Select.Item label="New Application" value="New Application" />
              <Select.Item label="Loan Status" value="Loan Status" />
              <Select.Item label="My Account" value="My Account" />
              <Select.Item label="Collections" value="Collections" />
              <Select.Item label="Other Issue" value="Other Issue" />
            </Select>
          </View>

          <CustomTextInput
            label="helpTextInput"
            value={formState.description}
            onChangeText={(text) => updateFormState({ description: text })}
            maxlength={MAX_LENGTHS.description}
            textColor="colorTheme.appPreferenceSubTitle"
            textStyles={styles.title}
            textInputStyles={[
              styles.CommentinputStyle,
              { color: LoginInputStyle },
            ]}
            textInputPlaceHolderText="Message"
            textinputplaceholderColor={CustSerInputStyle}
            multiline={true}
            numberOfLines={8}
          />

          <Text
            style={styles.title}
            fontFamily="fontBrand.csDetailsTitle"
            fontWeight="400"
            fontStyle="normal"
            color="colorTheme.appPreferenceSubTitle"
          >
            {t("requiredField")}
          </Text>

          <TouchableOpacity
            style={styles.sendButtonStyle}
            activeOpacity={0.5}
            onPress={handleSend}
          >
            <ActivePaymentButton fromParent={formState.btnName} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

export default CustomerService;
