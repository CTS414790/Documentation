import axios from "axios";
import { env } from '../config/index';

export const getPayment = async (token, paymentMode, date, deletePendingTrans) => {
  return new Promise((resolve, reject) => {
    axios({
      method: "post",
      url: env.baseURL + env.getPayment,
      // TODO once get clarity about request parameters
      data: {
        paymentDate: date,
        paymentModeCode: paymentMode,
        deletePendingTransactions: deletePendingTrans,
      }, 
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

export const postPayment = async (token, paymentMode, paymentTypeCode, transactionDate, applicationNumber, amount, routingNumber, accountNumber, accountTypeCode, isCheckBoxStatus) => {
  return new Promise((resolve, reject) => {
      axios({
        method: "post",
        url: env.baseURL + env.postPayment,
        data: {
           paymentModeCode: paymentMode,
           paymentTypeCode: paymentTypeCode,
           postPayments: [
            {
               applNo: applicationNumber,
               paymentDate: transactionDate,
               paymentAmount: amount
            }
          ],
           routingNumber: routingNumber,
           accountNumber: accountNumber,
           accountTypeCode: accountTypeCode,
           updateBankAccount: isCheckBoxStatus,
           note: ""
        }, // TODO once request body get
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

  export const postPaymentDebitAPI = async (token, paymentMode, paymentTypeCode, outstandingPayments, debitDetails, debitDate) => {
    return new Promise((resolve, reject) => {
        axios({
          method: "post",
          url: env.baseURL + env.postPayment,
          data: {
             paymentModeCode: paymentMode,
             paymentTypeCode: paymentTypeCode,
             postPayments: outstandingPayments,
             cardNumber: debitDetails.debitCardNo,
             cardExpirationDate: debitDate,   // Testing purpose 2022-05-24T10:29:30.342Z
             cardVerificationCode: debitDetails.debitCvv,
             customerInfo: { // Is it need to take from getSummory or UI details which is available ? 
              firstName: debitDetails.cardHoldername.split(' ', 1)[0],
              lastName: debitDetails.cardHoldername.split(' ', 2)[1],
              address1: debitDetails.debitBillingAddress,
              city: debitDetails.debitCity,
              state: debitDetails.debitState,
              zip: debitDetails.debitZipCode 
            },
             updateBankAccount: false,
             note: ""
          },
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

    export const postACHPayment = async (token, paymentMode, paymentTypeCode, outstandingPayments,routingNumber, accountNumber, accountTypeCode, isCheckBoxStatus) => {
      return new Promise((resolve, reject) => {
          axios({
            method: "post",
            url: env.baseURL + env.postPayment,
            data: {
               paymentModeCode: paymentMode,
               paymentTypeCode: paymentTypeCode,
               postPayments: outstandingPayments,
               routingNumber: routingNumber,
               accountNumber: accountNumber,
               accountTypeCode: accountTypeCode,
               updateBankAccount: isCheckBoxStatus,
               note: ""
            }, // TODO once request body get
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