import axios from "axios";
import { env } from '../config/index';

export const customerServiceSubmit = async (token, firstName, lastName, email, phoneNumber, messageCategory, description) => {
  return new Promise((resolve, reject) => {
    axios({
      method: "post",
      url: env.baseURL + env.customerService,
      data : {firstName: firstName, lastName: lastName, contactEmail : email, contactPhone: phoneNumber, messageCategory: messageCategory, messageBody: description},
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
