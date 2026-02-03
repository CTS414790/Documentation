import axios from "axios";
import { env } from '../config/index';

export const documentFetchUrl = async (token,pdfOnly,paymentType,applNo) => {
  return new Promise((resolve, reject) => {
    axios({
      method: "post",
      url: env.baseURL + env.getDocuments,
      data: {pdfOnly: pdfOnly, paymentType: paymentType, applNo: applNo},
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((response) => {
        resolve(response);
      })
      .catch((error) => {
        reject(error);
      });
  });
};

export const documentFetchHistory = async (token,includeLoanHistory,includePaymentHistory) => {
    return new Promise((resolve, reject) => {
      axios({
        method: "post",
        url: env.baseURL + env.getDocumentsHistory,
        data: { includeLoanHistory: includeLoanHistory, includePaymentHistory: includePaymentHistory},
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  };
