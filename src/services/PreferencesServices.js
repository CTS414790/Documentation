import axios from "axios";
import { env } from '../config/index';

export const custPreferencesUpdateProfile = async (token, customerEmail, mobileNumber, phoneNumber, allowMarketingEmails, allowMarketingCalls, allowMarketingTexts, allowServicingTexts) => {
  return new Promise((resolve, reject) => {
    axios({
      method: "post",
      url: env.baseURL + env.preferencesUpdateProfile,
      data: {
        custEmail: customerEmail,
        mobileNumber: mobileNumber,
        phoneNumber: phoneNumber,
        preferences: {
          allowMarketingEmails: allowMarketingEmails,
          allowMarketingCalls: allowMarketingCalls,
          allowMarketingTexts: allowMarketingTexts,
          allowServicingTexts: allowServicingTexts,
        }
      },
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((response) => {
        resolve(response);
      })
      .catch((error) => {
        resolve(error);
      });
  });
};
