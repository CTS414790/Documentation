export const env = {
    // Here you can put all your Staging environment variables accessible from Javascript.
    name: 'QA',
     // API calls 
    baseURL : 'https://qa-platform-api.tdcapp.com/api/v1',
    createMerchantToken : '/Token/CreateMerchantToken',
    validateEmail : '/Auth/ValidateEmail',
    login : '/Auth/Login',
    forgotPassword : '/Auth/ResetPassword',
    logout : '/Auth/Logout',
    homeData : '/Account/GetSummary',
    getDocuments : '/Account/GetDocuments',
    getDocumentsHistory : '/Account/GetAccountHistory',
    customerService :  '/Account/ContactUs',
    preferencesUpdateProfile : '/Account/UpdateProfile',  
    getPayment : '/Account/GetPayment',
    postPayment: '/Account/PostPayment',    
  };
  