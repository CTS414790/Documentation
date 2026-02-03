/* eslint-disable prettier/prettier */
import {
  PAYMENT_DETAILS,PAYMENT_FORM_SUBMIT_DETAILS,TRANSACTION_DATE,ACCOUNT_NUMBER, POST_PAYMENT_DETAILS_RESPONSE, TOTAL_PAYMENTAMOUNT, 
  RESET_REVIEWFLAG, STORE_DEBITDETAILS, MISSED_PAYMENTDETAILS, MULTI_PAYMENTDATE, USERADDED_ACCOUNTDETAILS, MULTI_PAYMENTAMOUNT, 
  MULTI_SPLIT_PAYMENTAMOUNT
  } from '../../actions/payment/types.js';

  export const initialState = {
    paymentdetails: {
      canUseExistingBank:false,
      achEffectiveDate:"",
      bankAccounts:""
    },
    additionalAmount : 0,
    transactionDate : '',
    accountNumber : '',
    postPaymentDetails: '',
    totalPaymentAmount: 0,
    resetReviewFlag : false,
    debitDetails : '',
    missedPaymentDetails: [],
    multiViewTransactionDate: [],
    userAddedAccountDetails: '',
    multiTransactionAmount: [],
    multiSplitTransactionAmount:[],
  };

  const paymentReducer = (state = initialState, action) => {
      switch (action.type) {
        case PAYMENT_DETAILS:
            return {...state, paymentdetails: action.payload.storedPaymentData};  
        case PAYMENT_FORM_SUBMIT_DETAILS:
            return {...state, additionalAmount: action.payload.getFormPaymentData}   
        case TRANSACTION_DATE:
          return {...state, transactionDate: action.payload.getTransactionDate} 
        case ACCOUNT_NUMBER:
          return {...state, accountNumber: action.payload.getAccountNumber}  
        case POST_PAYMENT_DETAILS_RESPONSE:
          return {...state, postPaymentDetails: action.payload.postPaymentDetails}
        case TOTAL_PAYMENTAMOUNT:
          return {...state, totalPaymentAmount: action.payload.totalPaymentAmount} 
        case RESET_REVIEWFLAG:
          return {...state, resetReviewFlag: action.payload.resetReviewFlag}     
        case STORE_DEBITDETAILS:
          return {...state, debitDetails: action.payload.storeDebitDetails}  
        case MISSED_PAYMENTDETAILS:
          return {...state, missedPaymentDetails: action.payload.missedPaymentDetails}  
        case MULTI_PAYMENTDATE:
          return {...state, multiViewTransactionDate: action.payload.multiViewTransactionDate} 
        case USERADDED_ACCOUNTDETAILS:
          return {...state, userAddedAccountDetails: action.payload.userAddedAccountDetails} 
        case MULTI_PAYMENTAMOUNT:
          return {...state, multiTransactionAmount: action.payload.multiTransactionAmount}
        case MULTI_SPLIT_PAYMENTAMOUNT:
          return {...state, multiSplitTransactionAmount: action.payload.multiSplitTransactionAmount}                              
        default:
            return state;
      }
  };

  export default paymentReducer;
