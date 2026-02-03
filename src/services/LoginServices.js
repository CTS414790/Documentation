import axios from "axios";
import uuid from "react-native-uuid";
import { env } from "../config/index";
import {
  logoutType,
  maxlendMerchantId,
  levelUpMerchantId,
  fastFundMerchantId,
  helpFulMerchantId,
} from "../utils/constant";
import { IS_FAST_FUND, IS_LEVEL_UP, IS_MAX_LEND } from "../utils/AppUtils";
const uuidValue = uuid.v4();
export const getMerchantToken = async () => {
  return new Promise((resolve, reject) => {
    axios
      .post(env.baseURL + env.createMerchantToken, null, {
        params: {
          merchantIdKey: IS_MAX_LEND
            ? maxlendMerchantId
            : IS_LEVEL_UP
            ? levelUpMerchantId
            : IS_FAST_FUND
            ? fastFundMerchantId
            : helpFulMerchantId,
        },
      })
      .then((response) => {
        resolve(response.data.token);
      })
      .catch((error) => {
        resolve(error);
      });
  });
};

export const validateEmailService = async (token, email, uniqueId) => {
  return new Promise((resolve, reject) => {
    axios({
      method: "POST",
      url: env.baseURL + env.validateEmail,
      data: { emailAddress: email, uniqueId: uniqueId },
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((response) => {
        resolve(response.data);
      })
      .catch((error) => {
        resolve(error);
      });
  });
};

export const validateUser = async (token, email, password, ssn, user) => {
  return new Promise((resolve, reject) => {
    axios({
      method: "post",
      url: env.baseURL + env.login,
      data: {
        userName: email,
        password: password,
        custSSN: ssn,
        validateForActiveLoanPastPresent: true,
        userSession: {
          sessionId: uuidValue,
          userId: user,
          logoutType: logoutType,
        },
      },
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((response) => {
        resolve(response.data);
      })
      .catch((error) => {
        resolve(error);
      });
  });
};

export const resetPassword = async (token, email, ssn, date) => {
  return new Promise((resolve, reject) => {
    axios({
      method: "post",
      url: env.baseURL + env.forgotPassword,
      data: { email: email, last4SSN: ssn, dateOfBirth: date },
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((response) => {
        resolve(response.data);
      })
      .catch((error) => {
        resolve(error);
      });
  });
};

export const logoutUser = async (token, user, sessionId) => {
  return new Promise((resolve, reject) => {
    axios({
      method: "post",
      url: env.baseURL + env.logout,
      data: { userId: user, logoutType: logoutType, sessionId: sessionId },
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((response) => {
        resolve(response.data);
      })
      .catch((error) => {
        resolve(error);
      });
  });
};
