import FastFundColors from "../../theme/FastFundColors";
import {
  fastFundSite,
  helpfulSite,
  levelUpSite,
  maxlendSite,
} from "../../url_constants/serviceURL";
import {
  IS_FAST_FUND,
  IS_HELP_FULL,
  IS_LEVEL_UP,
  IS_MAX_LEND,
} from "../../utils/AppUtils";

export let en;
en = {
  jailBroken: "Jailbreak detected",
  rooted: "Rooted device detected",
  jailBrokenMsg:
    "Your phone appears to be jailbroken. For security reasons, you will not be able to proceed while your phone is jailbroken.",
  rootedMsg:
    "Your phone appears to be rooted or altered in some way. For security reasons, you will not be able to proceed while your phone is rooted.",
  tryAgainBtn: "Try again",
  welcome: "WELCOME",
  logIn: "PLEASE SIGN IN",
  email: "Email",
  Password: "Password",
  remember: "Remember me",
  forgot: "Forgot password",
  signInFace: "Use Face Id",
  signInBiometricAndroid: "Use Fingerprint",
  signInBiometricIOS: "Use Touch Id",
  que: "QUESTIONS?",
  callText: "CALL 24/7  - ",
  maxlendCom: `${
    IS_MAX_LEND
      ? "MaxLend.com"
      : IS_LEVEL_UP
      ? "Levelupfunding.com"
      : "FastFundLending.com"
  }`,
  maxlendCall: " 877-936-4336",
  instCall: "NEW TO INSTALLMENT LOANS?",
  work: "HOW IT WORKS",
  rewards: "REWARDS",
  rewardsSch: "REWARDS LEVEL",
  menu: "MENU",
  faq: "FAQ",
  apply: "APPLY",
  forgotPWD: "FORGOT YOUR PASSWORD?",
  forgotPWDText: `Please tap below and you’ll be directed to reset your password on our website,${
    IS_MAX_LEND
      ? " MaxLend.com"
      : IS_LEVEL_UP
      ? " LevelUpFunding.com"
      : IS_HELP_FULL
      ? " HelpfulLending.com"
      : " FastFundLending.com"
  }. After you’ve successfully reset your password, you’ll be able to sign in to the app.`,
  forgotPWDInfo:
    "* Enter your info & tap below. We'll email a temporary link to reset your password.",
  forgotPWDLink:
    "* Click on the emailed link & follow instructions to reset your password.",
  forgotPWDExpire: "* The link will expire in 30 minutes.",
  backLogin: "BACK TO SIGN IN",
  confirmEmail: "Email",
  loading: "Loading your loan info...",
  user: "User Name",
  principalPaid: "PRINCIPAL PAID",
  totalAmount: "TOTAL LOAN AMOUNT",
  noCharge: "AMOUNT DO NOT INCLUDE INTEREST CHARGES",
  congrats: "Congrats, On Finishing Your Loan!",
  comeBack: "COME BACK & GET VIP PRICING ON YOUR NEXT LOAN!",
  special: "Do not miss out on this special offer!",
  disclaimer: "Probably need a disclaimer here a something",
  personal: "PERSONAL",
  myInfo: "MY INFORMATION IS CORRECT",
  editInfo: "Edit My Information",
  banking: "BANKING",
  income: "INCOME",
  pleaseCall:
    "PLEASE CALL CUSTOMER SERVICE IF YOU NEED TO EDIT YOUR INFORMATION",
  callNow: "CALL NOW",
  noChangesNeeded: "NO CHANGES NEEDED",
  submitApp: "Submit Application",
  startApp: "START YOUR APPLICATION",
  preferredLoan: "Choose Your Preferred Loan Amount",
  laonUpto: "Loans Up To $3,000",
  verifyApp: "VERIFY YOUR APPLICATION",
  letUsKnow: "Let Us Know If Anything Has Changed",
  forSubmit: "THANK YOU FOR SUBMITTING YOUR APPLICATION",
  preApprovedLoan: "YOU ARE PRE-APPROVED FOR",
  preapringLoan: "We are preparing your loan documents.",
  thanksForPatience: "Thanks for your patience..",
  callFreeFunding: "As a VIP, you may qualify for Call-Free Funding,",
  justComplete: "just complete the eSign process and you are all set.",
  paymentESign: "PAYMENT METHOD & E-SIGNATURE",
  chooseOne: "CHOOSE ONE:",
  viewLoanDoc: "VIEW YOUR LOAN DOCUMENTS HERE",
  militaryService: "MILITARY SERVICE",
  chooseOneStatement: "CHOOSE ONE of the following statements.",
  federalLow:
    "Federal low provides protections to active duty members of the armed forces and their dependents.",
  checkboxText:
    "By checking the box and elctronically signing below, you accept the terms and conditions here and in the loan Agreement & Disclosures, Application Agreement, and Payment Authorization(Agreements and Authorization). See the links to these documents at the bottom of the page. ",
  signBy: "Sign by typing your full name below.",
  borrowerName: "Borrower Name",
  ensureSign:
    "Please ensure your signature matches the name on your application",
  submit: "SUBMIT",
  goodGoing: "GOOD GOING,",
  completeApp: "Your application is complete and your",
  onWay: "is on the way",
  lookForIt: "Look for it in your bank account as soon as today.",
  finalizedScreen:
    "This screen will refresh with your new loan information once it is finalized",
  thanksForApplying: "THANKS FOR APPLYING",
  unableApproveLoan: "We are unable to approve you for a loan at this time.",
  declineReason:
    "You will receive written communication with reasons within the next 30 days. We hope to be able to serve you in the future",
  almostThere: "ALMOST THERE, ",
  eSignedSuccess:
    "You have successfully eSigned your loan documents and are a quick phone call away from finalizing your loan. We need to talk to you to verify your information.",
  tryToConnect:
    "We will try to reach you between 9 a.m. and 8 p.m. - or you can call at anytime, 24/7.",
  loginssn: "Verify last 4 of SSN to sign in",
  ssn: "Last 4 of SSN:",
  date: "Date of Birth",
  repaymentTitle: "PROGRESS TO PAYOFF",
  repaymentMiddleStartText: "Next",
  repaymentMiddleEndText: "Regular Payment",
  repaymentDue: "Due",
  repaymentPayment: "Amount",
  homeAmount: "Amount",
  repaymentPastDue: "YOUR ACCOUNT",
  repaymentPastDueNext: "IS PAST DUE.",
  repaymentPastDuePaymentMaxlend: "Make a payment in the app",
  repaymentPastDueCallMaxlend: "or call 877-943-6784.",
  repaymentPastDueContact: "To make a payment, select",
  repaymentPastDueService: '"Payments" below or contact',
  repaymentPastDueNum: "Advanced Customer Service",
  repaymentPastDueAccount: `at ${
    IS_MAX_LEND
      ? "877-943-6784"
      : IS_LEVEL_UP
      ? "833-715-1816"
      : IS_FAST_FUND
      ? "833-845-1021"
      : "833-863-1084"
  }.`,
  repaymentChargeoffBalance: "OUTSTANDING BALANCE:",
  repaymentChargeoffDue: "AMOUNTS PAST DUE:",
  repaymentChargeoffpayment1: "Payment 1",
  repaymentChargeoffpayment2: "Payment 2",
  repaymentDenied: "YOUR MOST RECENT",
  repaymentDeniedApp: "LOAN APPLICATION WAS",
  repaymentDeniedD: "DENIED.",
  repaymentDenied24: "Please wait at least 24 hours ",
  repaymentDenieddenial: "before reapplying at",
  repaymentDeniedBy: `${
    IS_MAX_LEND
      ? "MaxLend.com"
      : IS_LEVEL_UP
      ? "LevelUpFunding.com"
      : IS_FAST_FUND
      ? "FastFundLending.com"
      : "HelpfulLending.com"
  } or by phone.`,
  repaymentDebtAccount: "Your account is past due",
  repaymentDebtDue: "and has been placed with a",
  repaymentDebtAgency: "collection agency.",
  repaymentDebtContact: "PLEASE CONTACT",
  repaymentDebtCustomer: "ADVANCED CUSTOMER SERVICE",
  repaymentDebtNum: `${
    IS_MAX_LEND
      ? "877-943-6784"
      : IS_LEVEL_UP
      ? "833-715-1816"
      : IS_FAST_FUND
      ? "833-845-1021"
      : "833-863-1084"
  }.`,

  returnedDebtMessage1: "Please contact",
  returnedDebtMessage2: "Advanced Customer Service",
  returnedDebtMessage3: `${
    IS_MAX_LEND
      ? "877-943-6784"
      : IS_LEVEL_UP
      ? "833-715-1816"
      : IS_FAST_FUND
      ? "833-845-1021"
      : "833-863-1084"
  }.`,
  returnedDebtMessage4: "about your account.",

  repaymentpendingA: "YOUR LOAN APPLICATION ",
  repaymentpending: "IS CONDITIONALLY APPROVED.",
  repaymentpendingYou: `To finalize, eSign at ${
    IS_MAX_LEND
      ? "MaxLend.com"
      : IS_LEVEL_UP
      ? "LevelUpFunding.com"
      : IS_FAST_FUND
      ? "FastFundLending.com"
      : "HelpfulLending.com"
  }`,
  repaymentpendingApp: "and have a confirmation call with",
  repaymentpendingFin: `${IS_LEVEL_UP ? "Customer Care" : "Customer Service"}, ${
    IS_MAX_LEND ? "if necessary." : "if a call is required."
  }`,
  repaymentpendingShow: "When your loan is finalized,",
  repaymentpendingMax: "you'll be able to see the details here.",
  repaymentpendingLoan: "loan documents.",

  homeVoidedRecent: "YOUR MOST RECENT LOAN HAS",
  homeVoidedLoan: "LOAN HAS",
  homeVoided: "BEEN VOIDED.",
  homeVoidedConnect: "If you have questions,",
  homevoidedCus: `please call ${
    IS_LEVEL_UP ? "Customer Care" : "Customer Service"
  } at `,
  homeVoidedNum: `${
    IS_MAX_LEND
      ? "877-936-4336"
      : IS_LEVEL_UP
      ? "833-715-1810"
      : IS_FAST_FUND
      ? "833-845-0966"
      : "833-863-1086"
  }.`,
  homeVoidedVisit: `or go to ${
    IS_MAX_LEND
      ? "MaxLend.com"
      : IS_LEVEL_UP
      ? "LevelUpFunding.com"
      : IS_FAST_FUND
      ? "FastFundLending.com"
      : "HelpfulLending.com"
  } and submit`,
  homeVoidedappli: "a new application for approval.",

  homePaidOff: "CONGRATS! YOU PAID OFF",
  homePaidOffYou: "YOUR MOST RECENT LOAN.",

  homePaidOffIf: "Ready for a new loan? ",
  homePaidOffMax: `Sign in at ${
    IS_MAX_LEND
      ? "MaxLend.com"
      : IS_LEVEL_UP
      ? "LevelUpFunding.com"
      : IS_FAST_FUND
      ? "FastFundLending.com"
      : "HelpfulLending.com"
  } for the VIP`,
  homePaidOffMaxLower: `Sign in at ${
    IS_MAX_LEND
      ? "MaxLend.com"
      : IS_LEVEL_UP
      ? "LevelUpFunding.com"
      : IS_FAST_FUND
      ? "FastFundLending.com"
      : "HelpfulLending.com"
  } for the VIP loan`,
  homePaidOffCanLower: `application or call ${
    IS_LEVEL_UP ? "Customer Care" : "Customer Service"
  } to apply by phone.`,

  homePaidOffCan: `application or call ${
    IS_LEVEL_UP ? "Customer Care" : "Customer Service"
  } to apply by phone.`,
  homePaidOffLoan: "feature in this app without having a current loan.",

  homePaidOffApp: "You may still view & use most other app features,",
  homePaidOffAppLower:
    "You may still view & use most other app features, even if you aren't currently in a loan.The payment portal is only accessible when you’re repaying a loan. ",

  homePaidOffEven: "even if you aren't currently in a loan.",

  homeLowerchargeOffPay: "PAYOFF AMOUNT",
  homeLowerchargeOffDue: "PAST DUE",
  homeLowerchargeOffPayment: "Payment",

  homeWithdrawnYour: "YOUR MOST RECENT LOAN APPLICATION",
  homeWithdrawnRecent: "RECENT LOAN APPLICATION",
  homeWithdrawnWas: "WAS WITHDRAWN.",
  homeWithdrawnTo: "To apply for another loan,",
  homeWithdrawnLog: `log in at ${
    IS_MAX_LEND
      ? "MaxLend.com"
      : IS_LEVEL_UP
      ? "LevelUpFunding.com"
      : IS_FAST_FUND
      ? "FastFundLending.com"
      : "HelpfulLending.com"
  }`,
  homeWithdrawnOr: `or contact ${
    IS_LEVEL_UP ? "Customer Care" : "Customer Service"
  } at`,
  homeWithdrawnNum: `${
    IS_MAX_LEND
      ? "877-936-4336."
      : IS_LEVEL_UP
      ? "833-715-1810."
      : IS_FAST_FUND
      ? "833-845-0966."
      : "833-863-1086."
  }`,

  homeLoanStatusCommon: "You may still view & use most",
  homeLoanStatusCommonApp: "other app features, even if you ",
  homeLoanStatusCommonLoan: "aren’t currently in a loan.",
  homeLoanStatusCommon4: "The payment portal is only accessible",
  homeLoanStatusCommon5: "when you’re repaying a loan.",

  loanDetailsTitle: "LOAN DETAILS",
  loanDetailsNextTitle: "Rewards Level",
  loanDetailsPrincipal: "PRINCIPAL PAID",
  loanDetailsAmount: "LOAN AMOUNT",
  loanDetailsInterest: "Amounts do not include finance charges.",
  loanDetailsCustomer: "Call Customer Service to set up extra",
  loanDetailsCustomerService: "payments or pay off your loan.",
  loanDetailsAdvance: "Advanced",
  loanDetailsCustomerCircle: "Customer Service",
  loanDetailsNum: "at 111-111-1111",
  loanDetailsAbout: "about your",
  loanDetailsAccount: "account",
  loanDetailsContact: `Make a payment in the app or call ${
    IS_MAX_LEND
      ? "877-943-6784"
      : IS_LEVEL_UP
      ? "833-715-1816"
      : IS_HELP_FULL
      ? "833-863-1084"
      : "833-845-1021"
  }.`,
  loanDetailsCus: "payment in the",
  loanDetailsAt: "app or call Advanced",
  loanDetailsAcc: "at 877-943-6784.",
  loanDetailsEnd: "account",
  loanDetailsNumber: "Customer Service ",
  loanDetailsPastdue: "YOUR ACCOUNT IS PAST DUE",
  loanNum: "Loan #",
  payments: "# of Payments",
  dateFunded: "Date Funded",
  funded: "Funded",

  homeInnerCircle: "OF MY ",
  homeInnerCircleLast: "LOAN PAID OFF",
  homeFirstTab: "REPAYMENT PROGRESS",
  homeSecondTab: "LOAN DETAILS",
  homeSecondBox: "NEXT PAYMENT AMOUNT",
  beforeListText: "SCHEDULE AT A GLANCE",
  beforeBoxText: "NEXT PAYMENT",
  homeContact: "Please contact Advanced",
  homeCustomer: `Customer ${IS_MAX_LEND ? "Service" : "Care"} at 833-793-1152`,
  homeSch: "SCHEDULED",
  homeFull: "View Full Schedule",
  homeAccount: "about your account",
  homePay: "PAY IN FULL AMOUNT",
  homeUptoDate: "Please bring your account up to date",
  homeOnline: "Make a payment online orcontact Advanced",
  homeCircleText: "Amounts do not include interest charges",
  homePrincipalPaid: "Principal Paid",
  homeloanDetailsAmount: "Loan Amount",

  paymentHeading: "PAYMENT SCHEDULE",
  paymentTopText: "Want To Make And Additional Payment",
  paymentText: "To Pay Off Your Loan Faster?",
  paymentCircleBox: "COMING SOON",
  paymentCircleBoxText: "IN APP PAYMENTS",
  paymentCollapseFirst: "MORE LOAN DETAILS",
  paymentCollapseSecond: "LESS LOAN DETAILS",
  paymentLoan: "My Loan Details",
  paymentGreen: "GREEN LEVEL 1",
  paymentLoanNum: "LOAN #",
  paymentLoanAmount: "LOAN AMOUNT:",
  paymentLoanTerm: "NUMBER OF",
  PaymentDate: "DATE FUNDED",
  paymentBoxTitle: "FULL PAYMENT SCHEDULE",
  paymentReward: "REWARDS",
  paymentGreen: "GREEN 1",
  loanDetailsPayment: "PAYMENTS",
  loanDetailsPayment1: "# of Payments",
  loanDetailsOf: "Of Loan Paid Off",
  loanDetails: "LOAN DETAILS",

  loanScheduleLoan: "LOAN AMOUNT",
  loanSchedulePayment: "NEXT PAYMENT:",
  loanScheduleAmount: "AMOUNT DUE:",
  loanScheduleLast: "Due",
  loanSchedulechargeOffService: `Make a payment in the app or call ${
    IS_FAST_FUND
      ? "833-845-1021."
      : IS_MAX_LEND
      ? "877-943-6784."
      : IS_HELP_FULL
      ? "833-863-1084."
      : "833-715-1816."
  }`,
  loanSchedulechargeOffAccount: `${
    IS_FAST_FUND
      ? "call 833-845-1021."
      : IS_MAX_LEND
      ? "contact Advanced Customer Service at  877-943-6784."
      : "contact Advanced Customer Service at  833-715-1816."
  }`,
  loanSchedulechargeOffStart: "Your account is past due.",
  loanSchedulePaidOffCon: "CONGRATS! YOU PAID",
  loanScheduleYou: "OFF YOUR MOST",
  loanScheduleYour: "RECENT LOAN.",
  loanScheduleListPast: "PAST DUE",
  loanScheduleListPaid: "PAID",
  loanCount: "Loan Count",
  payoffDate: "Payoff Date",
  LoanNumber: "Loan Number",
  of: "of",
  paymentReceived: "Paid",
  missedPayment: "Missed Payment",
  regularPayment: "Regular Payment",
  currentPayment: "Current Payment",
  dueDate: "Due Date",
  interestAccrued: "Interest Accrued",
  principalBalance: "Principal Balance",

  documentsTitle: "DOCUMENTS",
  documentsNextText: "View Your Documents",
  documentsLoan: "Current Loan Agreement",
  documentsAfterLoan: "Includes:",
  documentsApp: "Application Agreement",
  documentsEle: " Electronic Consent",
  documentsPrivacy: "Privacy Policy",
  documentsTcpa: " TCPA Agreement",
  documentsDate: "FUNDED DATE",
  documentsPrincipal: "PRINCIPAL",
  documentsPayOff: "PAY-OFF DATE",
  documentsHistory: "LOAN HISTORY",
  documentsOld: "View your previous loan agreements",
  documentsIcon: "ICON KEY",

  // ACS Payment Details of
  acsDetailsMiss: "Missed Payments",
  acsDetailsPay: "Payment",
  //Payment Screen Phase 2

  makePayment: "MAKE A PAYMENT",
  nextPayment: "Next Payment:",
  fullPayment: "Pay In Full Amount",
  pendingPayment: "Pending Payment/s:",
  onNext: "on",
  asOf: "as of",

  paymentMethod: "PAYMENT METHOD",
  methodForm: "Pay From",
  methodFormCaps: "PAY FROM:",
  methodACH: "ACH Checking Acct ",
  methodACHOuter: "ACH Checking Acct ",
  methodBank: "This is the bank account associated with your loan.",
  methodCall: `If you need to change your bank account, please call Customer ${
    IS_LEVEL_UP ? "Care" : "Service"
  }.`,
  method: "Method",
  methodReset: "CANCEL",
  methodCancel: "CANCEL",
  methodType: "TO STEP 2: PAYMENT TYPE",
  testArrow: ">",
  acsmethodDebit:
    "You can opt for a one-time debit card payment today or schedule future ACH payment/s.",
  chargeOffMethod:
    "You can opt for a one-time debit card payment today or schedule up to three ACH payments in the future.",
  acsmethodAch: "schedule future ACH payment/s",
  debitSelect:
    "When you pay by debit card, your payment is deducted as soon as you authorize & submit it.",
  achSelect:
    "When you choose to pay with your bank account through the Automated Clearing House (ACH) Network, your loan payments are automatically deducted from your account on the dates you schedule.",
  achMore:
    "When you choose to pay with your bank account through the Automated Clearing House (ACH) Network,",
  debitSelect2: "deducted as soon as you authorize & submit it.",

  debitMethod: "DEBIT CARD",
  debitNum: "Card Number",
  debitName: "Name as it appears on card",
  debitAddress: "Billing Address",
  debitCity: "City",
  debitState: "State",
  debitExp: "Expiration",
  debitCVV: "CVV",
  debitZip: "Billing Zip",
  debitReset: "CANCEL",
  debitcardDateDesc:
    "Debit card payments occur on the date you authorize them. Currently, they cannot be scheduled in the future.",

  paymentDate: "PAYMENT DATE",
  datePay: "Date",
  dateDescPayPlus:
    "You cannot change the payment date because you added to your regular payment that is scheduled for",
  dateDescPayOff1:
    "You can schedule this payment on any banking business day (no holidays or weekends) between",
  dateDescPayOff2: "and the date your next payment is due.",
  datePendingDescPayOff:
    "While your extra payment is pending, the only early payoff date available is your next payment due date.",
  datePendingDescPayOff1: "Please select a payoff date any time between",
  datePendingDescPayOff2: "and the date your next payment is due",
  achDueDateSamePayOff: "The only date currently available for your payoff is",
  achDueDateSamePayOff1:
    ", the date your next payment is due. If you want to schedule your payoff for a later date, please log in after",
  achDueDateSamePayOff2: "to arrange to pay off your loan.",
  achDueSameDateFinalPay1:
    "The only date currently available for your payoff is",
  achDueSameDateFinalPay2: ", the date your final payment is due.",
  achPaymentDate:
    "Please select your payment date/s. All payment dates must be on banking business days. You cannot schedule payments on holidays or weekends. If you are scheduling multiple ACH payments, please schedule at least one payment per month.",
  achPaymentDateMin:
    "Please select your payment date/s. All payment dates must be on banking business days. If you are scheduling multiple ACH payments, please schedule at least one payment per month.",
  achPaymentDatePayOff:
    "Please select your payment date. All payment dates must be on banking business days.",
  dateType: "TO STEP 4: REVIEW PAYMENT",
  weekendHolidayMsg:
    "The payment date you selected is not allowed because it falls on a weekend or holiday. Please schedule your payment on a banking business day.",
  paymentReviewTitle: "Review & Authorization",
  paymentThanks: "THANK YOU",
  paymentSche: "For Scheduling Your Payment",
  paymentThanksPay: "PAY FROM",
  paymentReviewPay: "PAY FROM",
  paymentThanksDate: "DATE",
  paymentThanksAmount: "AMOUNT",
  dateFormat: "MM/DD/YYYY",
  ConfirmationNumber: "CONFIRMATION NUMBER:",

  paymentStaticTextOne: `Payment method and other restrictions may apply. For same day 
  payment, contact Customer ${
    IS_LEVEL_UP ? "Care" : "Service"
  } before 5 p.m. Eastern Time 
  on banking business days. If same day payment isn’t available,
   your payment will be posted on the next banking business day.
   Interest may continue to accrue until your payment is processed on the next banking business day.`,
  paymentStaticTextReview: `You may revoke this authorization by contacting us at least 3 days prior to your payment date either in writing at ${
    IS_MAX_LEND
      ? "P.O. Box 720 Parshall, ND 58770 or by phone at 877-936-4336."
      : IS_LEVEL_UP
      ? "P.O. Box 244, Ft. Thompson, SD 57339 or by phone at 833-715-1810."
      : IS_HELP_FULL
      ? "P.O. Box 246, Ft. Thompson, SD 57339 or by phone at 833-863-1086."
      : "1100 S. Market St. #70, Solon, IA  52333 or by phone at 833-845-0966."
  }`,

  //Payment Type Phase 2
  PayoffAmonut: `This is a payoff estimate. This estimate could change based on the payoff date you select, to reflect interest and fees through that date. Your actual payoff amount will be determined by`,
  SchedulePayment:
    "If you schedule your payment on a different date, the payoff amount",
  ChangeAmount:
    "the payment date selected. Your payment isn’t finalized until you review and authorize it. ",
  More: "MORE",
  less: "LESS",
  PaymentPlusLoan: `${
    IS_MAX_LEND
      ? "Payment Plus"
      : IS_LEVEL_UP || IS_HELP_FULL
      ? "Payment Boost"
      : "Pay Extra"
  } allows you to add a little - or a lot - to any regular loan payment.`,
  AdditionalAmount:
    "This additional amount goes directly to pay down your principal and may help you save on finance charges.",
  SelectOption: "Select An Option",
  NextPayment: "Next Payment",
  DueOn: "due on",
  PaymentPlus: `${
    IS_MAX_LEND
      ? "Payment Plus"
      : IS_LEVEL_UP
      ? "Payment Boost"
      : IS_HELP_FULL
      ? "Payment Boost"
      : "Pay Extra"
  }`,
  Additional: "Additional",
  PayOffLoan: "Pay Off Loan",
  CheckOff: "Check Payoff Amt",
  CheckPay: " Payoff Amt",
  RegularPay: "Your regular",
  seeOff: "See payoff amount",
  stayInform: "stay informed",
  optMeOut: "opt me out",
  RegularPayment:
    "payment is automatically deducted from your account on the due date. No need to set up a payment.",
  PendingTransactionPay: "YOU HAVE A",
  PendingTransactionAmount:
    "PENDING PAYMENT IN PROCESS THAT CANNOT BE CANCELLED.",
  PendingTransactionAmountNote:
    "THIS PAYMENT WILL BE DEDUCTED AS WE CALCULATE YOUR PAYOFF AMOUNT.",
  Payment: "Payment",
  CurrentLoanBal: "Current Loan Balance",
  FeeSavings: "Fee Savings (Early Payoff)",
  EstimatedPay: "Estimated Payoff Amount",
  ToStep3: "to step 3: payment date >",
  EnterAmount:
    "Please enter the amount you want to add to your payment. You can add up to",
  NextPaymentAmt: "Next Payment",
  AdditionalAmt: "Additional Amount",
  TotalPayment: "Total Payment",
  ToStep2: "to step 2: payment method >",
  PaymentType: "PAYMENT TYPE",
  CheckingAct: " ACH Checking Acct",
  CheckingActAch: "ACH - Checking Acct",
  ACHCheckingAccount: "ACH - CHECKING ACCOUNT",
  DebitAct: "Debit Card",
  Date: "Date",
  ACSDate: "Date",
  LoanPayoff: "Loan Payoff Amount",
  Cancel: "CANCEL",
  Reset: "RESET",
  TotalAmount: "Total Payment Amount",
  TotalAmountBoost: "Total Amount",
  Ok: "Ok",
  yes: "YES",
  no: "NO",
  PendingTransactionCancelledPay: "You have a pending payment of",
  on: "on",
  PendingTransactionCancelledPaySchedule:
    "To schedule your loan payoff, you’ll need to cancel your pending payment so we can properly calculate the payoff amount.",
  cancelPayment: "CANCEL YOUR PENDING PAYMENT?",
  debitDeclineError:
    "Your debit card was declined and we were unable to process your payment. If you think this is in error, please contact your bank.",
  // Payment screen error
  paymentDetailsError: "We’re sorry.",
  paymentDetailsError1:
    "An error occurred and we were unable to process your payment.",
  paymentDetailsError2: `${
    IS_MAX_LEND
      ? "Please contact Customer Service at 877-936-4336, 24/7, to set up your payment"
      : IS_LEVEL_UP
      ? "Please contact Customer Care at 833-715-1810, 24/7, to set up your payment."
      : IS_HELP_FULL
      ? "Please contact Customer Service at 833-863-1086, 24/7, to set up your payment."
      : "Please contact Customer Service at 833-845-0966, 24/7, to set up your payment."
  }`,
  paymentDetailsError3: "to set up your payment.",
  isValidForPaymentError:
    "YOU CANNOT CURRENTLY SCHEDULE PAYMENTS THROUGH THE PORTAL.",
  isValidForPaymentError1: `If you think this is an error, please contact Customer ${
    IS_MAX_LEND
      ? "Service at 877-936-4336"
      : IS_HELP_FULL
      ? "Service at 833-863-1086"
      : IS_LEVEL_UP
      ? "Care at 833-715-1810"
      : "Service at 833-845-0966"
  }.`,
  isValidForPaymentError2: "Or refresh your screen and try again.",
  canUseExistingBankError:
    "THERE WAS A PROBLEM WITH YOUR BANK ACCOUNT ON FILE.",
  canUseExistingBankError1: `Please contact Customer ${
    IS_MAX_LEND
      ? "Service at 877-936-4336"
      : IS_HELP_FULL
      ? "Service at 833-863-1086"
      : IS_LEVEL_UP
      ? "Care at 833-715-1810"
      : "Service at 833-845-0966"
  } to resolve the issue.`,
  //ACH Payment Amount
  OtherAmount: "Pay Other Amount",
  PaymentAmountHeader: "Payment Amount",
  PaymentAmount: `Payment ${IS_MAX_LEND ? "Amount" : ""}:`,
  OptToPayChargeOff:
    "You can opt to pay any amount between your minimum payment due and your payoff amount.",
  OptToPay:
    "You can opt to pay any amount between your minimum payment due and your payoff amount.Just select minimum payment due",
  OptionToAdd:
    "- and then you'll see the option to add to your payment up to the payoff amount.",
  MinimumPaymentDue: "Minimum Due",
  PayOffMyLoan: `Pay Off Loan`,
  MinimumPayment: "Minimum Payment",
  ScheduleAnotherPayment: "Schedule Another Payment",
  Payment1: "Payment #1",
  Payment2: "Payment #2",
  Payment3: "Payment #3",
  multiPayment1: "Payment #1",
  multiPayment2: "Payment #2",
  multiPayment3: "Payment #3",
  MinimumPay: "must be a minimum of ",
  TotalPay: "Total Payment",
  TotalPayments: "Total Payment(s):",
  ACHAuthorize: `I authorize ${
    IS_MAX_LEND
      ? "MaxLend"
      : IS_LEVEL_UP
      ? "Level Up Funding"
      : IS_FAST_FUND
      ? "Fast Fund Lending"
      : "Helpful Lending"
  }`,
  ACHAuthorize1: "to make the above payment(s) using my debit card.",
  ACHAuthorizeChecking: `I authorize ${
    IS_MAX_LEND
      ? "MaxLend"
      : IS_LEVEL_UP
      ? "Level Up Funding"
      : IS_FAST_FUND
      ? "Fast Fund Lending"
      : "Helpful Lending"
  } to make the above ACH payment(s) using my checking account.`,
  AuthAgreeText: `One time charge: I authorize a one-time charge to my debit card by ${
    IS_MAX_LEND
      ? "MaxLend"
      : IS_LEVEL_UP
      ? "Level Up Funding"
      : IS_FAST_FUND
      ? "Fast Fund Lending"
      : "Helpful Lending"
  }. I will be charged the following amounts on the following date: `,
  AuthAgreeText1: `. By agreeing to this Authorization, I agree to receive notice only when the debit amount falls outside the specified range. The specified range of debits will be between ½ the scheduled payment amount and the scheduled payment amount. I understand and agree that no prior notification will be provided unless the debit amount changes outside the specified range or the date changes, in which case I will receive notice from ${
    IS_MAX_LEND
      ? "MaxLend"
      : IS_LEVEL_UP
      ? "Level Up Funding"
      : IS_FAST_FUND
      ? "Fast Fund Lending"
      : "Helpful Lending"
  }`,
  AuthAgreeText2: "at least 10 days prior to the payment being collected.",
  AuthAgreeText3: `I understand that this authorization will remain in effect unless I cancel it. I agree to notify ${
    IS_MAX_LEND
      ? "MaxLend"
      : IS_LEVEL_UP
      ? "Level Up Funding"
      : IS_FAST_FUND
      ? "FastFund"
      : "Helpful Lending"
  } of my request to cancel this authorization within a time period that allows ${
    IS_MAX_LEND
      ? "MaxLend"
      : IS_LEVEL_UP
      ? "Level Up Funding"
      : IS_FAST_FUND
      ? "FastFund"
      : "Helpful Lending"
  } and my financial institution a reasonable opportunity to act on my request. I agree to notify the ${
    IS_MAX_LEND
      ? "MaxLend"
      : IS_LEVEL_UP
      ? "Level Up Funding"
      : IS_FAST_FUND
      ? "FastFund"
      : "Helpful Lending"
  } in writing of any changes in my account information at least 15 days prior to the next billing date. If the above noted payment date fall on a weekend or holiday, I understand that the payments may be executed on the next business day. For debits to my checking/savings account, I understand that because these are electronic transactions, these funds may be withdrawn from my account as soon as the noted transaction dates. I acknowledge that the origination of debit transactions to my account must comply with the provisions of U.S. law. I certify that I am an authorized user of this debit card and will not dispute these scheduled transactions with my bank or debit card company; so long as the transactions correspond to the terms indicated in this authorization form.`,
  AuthAgreeText4:
    "A receipt for this payment will be provided to you and the charge will appear on your debit card or bank statement. You have the right to receive notice of all debits that vary in amount.",
  AuthAgreeTextForAch: `I understand that this authorization will remain in effect until I cancel it. I agree to notify ${
    IS_MAX_LEND
      ? "MaxLend"
      : IS_LEVEL_UP
      ? "Level Up Funding"
      : IS_FAST_FUND
      ? "FastFund"
      : "Helpful Lending"
  } of my request to cancel this authorization within a time period that allows ${
    IS_MAX_LEND
      ? "MaxLend"
      : IS_LEVEL_UP
      ? "Level Up Funding"
      : IS_FAST_FUND
      ? "FastFund"
      : "Helpful Lending"
  } and my financial institution a reasonable opportunity to act on my request. I agree to notify the ${
    IS_MAX_LEND
      ? "MaxLend"
      : IS_LEVEL_UP
      ? "Level Up Funding"
      : IS_FAST_FUND
      ? "FastFund"
      : "Helpful Lending"
  } in writing of any changes in my account information at least 15 days prior to the next billing date. If the above noted payment dates fall on a weekend or holiday, I understand that the payments may be executed on the next business day. For debits to my checking/savings account, I understand that because these are electronic transactions, these funds may be withdrawn from my account as soon as the  noted transaction dates. I acknowledge that the origination of debit transactions to my account must comply with the provisions of U.S. law. I certify that I am an authorized user of this bank account and will not dispute these scheduled transactions with my bank; so long as the transactions correspond to the terms indicated in this authorization form.`,
  AuthAgreeTextForAch1:
    "A receipt for this payment will be provided to you and the charge will appear on your bank statement. You have the right to receive notice of all debits that vary in amount.",
  Agree: "AGREE",
  Authorization: "AUTHORIZATION",
  DebitCard: "DEBIT CARD",
  ReviewPayoff: "Payoff Amount",
  ReviewPayment:
    "Please review your payment details. If everything is in order, submit your payment.",
  ReviewPayoffPaymentDate: "This amount reflects interest & fees through",
  ReviewPayoffPaymentDateSelected:
    "the date you selected to pay off your loan.",
  ACSPayoffAmount:
    "This amount is a payoff estimate only, based on a payoff date of {first available payment date}. ",
  ACSPayoffAmount2:
    "If you schedule your payment on a different date, amount will change",
  PleaseSelect: "Please select an option.",
  ChargeOffACHPayment:
    "You can opt to pay any amount between your minimum payment due and your payoff amount. You can schedule up to 3 ACH payments in the future.",
  DeliquencyACHMinimumPay:
    "You can schedule one ACH payment to cover each missed payment, up to a total of 3 payments.",
  DeliquencydebitMinimumpay:
    "Your minimum payment will be deducted from your bank account via debit card when you review & submit it.",
  PayoffWithDebit:
    "The payoff amount shown includes the principal and interest through today’s date. One-time debit card payments occur as soon as you authorize them.",
  PayoffWithACH: `This is a payoff estimate.${
    IS_FAST_FUND ? "This" : "Your"
  } payoff estimate could change based on the payoff date you select, to reflect interest and fees through that date. Your actual payoff amount will be determined by the payment date selected.`,
  PayoffWithACH2:
    "Your payment isn’t finalized until you review and authorize it. ",

  // Customer Care Screen
  customerService: `${IS_LEVEL_UP ? "CUSTOMER CARE" : "CUSTOMER SERVICE"}`,
  weHelpYou: "How Can We Help You Today?",
  contactAnytime: "CONTACT US 24/7.",
  sendAMessage: "SEND A MESSAGE",
  firstName: "First Name*",
  lastName: "Last Name*",
  emailCustomer: "Email*",
  phoneNumber: "Phone Number*",
  messageCategory: "Choose Message Category*",
  helpTextInput: "How can we help?*",
  requiredField: "*Required Field",
  //Preferences Screen
  preferences: "PREFERENCES",
  communicate: `${
    IS_MAX_LEND
      ? "Tell us how you like to stay in touch."
      : IS_FAST_FUND || IS_HELP_FULL
      ? "Tell us how you like to stay in touch."
      : "How do you want to communicate?"
  }`,
  stayUpToDateMaxLend: `Stay up to date with ${
    IS_MAX_LEND ? "MaxLend" : "Level Up Funding"
  }.`,
  pickPreferences: "Pick your preferences below.",
  emailMessages: "Marketing Emails",
  marketingEmails: `${
    IS_MAX_LEND
      ? "Get the latest info & offers"
      : IS_FAST_FUND || IS_HELP_FULL
      ? "Get the latest info & offers"
      : "Get the latest offers & new features"
  }`,
  mainEmailAddress: "Email Address",
  emailAddress: "My Email:",
  phonenumbers: "Phone Number(s)",
  marketingCalls: "Marketing Calls",
  main: "Main",
  cell: "Cell",
  myCell: "This is my cell",
  callingAgreement: "Calling Agreement",
  textingAgreement: "Texting Agreement",
  Agreement1: `Contact me at the number(s) listed below to receive telemarketing calls that provide notices and special sales offers using prerecorded messages and/or an automatic dialing system from ${
    IS_MAX_LEND
      ? "MaxLend"
      : IS_FAST_FUND
      ? "Fast Fund Lending"
      : IS_HELP_FULL
      ? "Helpful Lending"
      : "Level Up Funding"
  }, its agents and affiliates. I am not required to provide this consent to receive a loan.`,
  agree: "I agree to the",
  tcpaTerms: "TCPA terms.",
  MainCell: "Main: 619-644-2093 Cell: 123-456-7890.",
  textMessages: "Text Messaging",
  Agreement2: `Contact me at the number(s) listed below to receive telemarketing and/or account servicing calls via text message using an automatic dialing system and prerecorded messages from  ${
    IS_MAX_LEND
      ? "MaxLend"
      : IS_FAST_FUND
      ? "Fast Fund Lending"
      : IS_HELP_FULL
      ? "Helpful Lending"
      : "Level Up Funding"
  }, its agents and affiliates that provide notices and special sales offers. I am not required to provide consent to marketing text messages to receive a loan.`,
  tcpaAndSms: "TCPA and SMS terms",
  tcpa: "TCPA",
  sms: "SMS terms",
  and: "and",
  privacyPolicy: "Privacy Policy",
  specifics: ", which provide the specifics.",
  CellNumber: "Cell: 123-456-7890.",
  accountServicing: "Account Servicing",
  marketing: "Marketing",
  frequency:
    "The frequency of text messages may vary based on account activity. Message and data rates may apply.",
  consent:
    "By selecting yes for marketing calls or text messages and continuing, you are providing your consent in agreement to the terms.",
  AreYouSure: "ARE YOU SURE?",
  EmailSwitchText:
    "Emails are a great way to stay up to date on new offers & benefits. You can also opt out any time through the unsubscribe link on our marketing emails.",
  stayInformed: "STAY INFORMED",
  Optmeout: "OPT ME OUT",
  callingDialog: "Phone calls are an easy, convenient way to stay in touch.",
  textingDialog:
    "Text messaging is an easy way to keep up to date – and keep valuable info right at your fingertips. You can also opt out by replying “STOP” to any of our text messages.",
  // General
  noConnection:
    "No Connection. Please make sure your device is connected to the internet and try again.",
  futurePaymentAct: "Use this account for future payments",
  ABARouting: "ABA Routing #",
  CheckingAccount: "Checking Account #",
  AlertMessages: {
    postPaymentFailed: "Post Payment Transaction Failed",
    exceedAmountPlus:
      "Your total payment amount is close to your loan payoff amount and exceeds the maximum total payment you can make under this option at this time, which is $",
    exceedPayPlusAmount:
      "Your total payment amount is close to your loan payoff amount and exceeds the maximum total payment you can make under this option at this time, which is $",
    chooseOne: "To continue, please choose one.",
    exceedTotalAmount:
      "You cannot exceed the amount that would pay off your loan. Please enter a new payment amount",
    exceedTotalAmountCheck:
      "You cannot exceed the amount that would pay off your loan.",
    leastAmount: "Your payment must be at least $",
    belowAddOnAmount: "Payment must be more than minimum payment amount",
    genericError:
      "Something went wrong with server, please try again after some time.",
    noInternet: "No Connection. Please check the Internet and try again.",
    validateEmail:
      "Please enter your email address in this format: name@example.com",
    enterEmail:
      "Please enter your email address in this format: name@example.com",
    endValidateEmail:
      "You must have an email address for your account. If you want to opt out of marketing emails, select “No” for Marketing Emails.",
    leastOneNumber: "You must have at least one phone number for your account.",
    enterPassword: "Password is Required",
    enterSSN:
      "Please enter the last four digits of your social security number",
    enterDate: "Please enter your birthdate in this format: mm/dd/yyyy",
    verifySSN: "Please verify your social security number",
    userNotRegistered:
      "This email address is not associated with an existing account",
    userBlocked:
      "Invalid sign in. Access temporarily blocked. To reset your password, tap the Forgot Password link & follow instructions.",
    userReset:
      "We recently processed a password reset request for this account. To reset your password, you must use the link in the email we sent. Please check your inbox and spam folder for the email.",
    userInvalid: "Invalid sign in. Please try again.",
    fingerChangeDetected:
      "Change in biometrics set up has been detected, Please login with your Email ID & Password.",
    enableBiometricsCheckBox: "Enable the biometrics check box",
    firstTimeUser:
      "First Time Login, Please login with your Email ID & Password.",
    linkPassed:
      "We’ve sent you an email with a link you’ll need to use to reset your password. The link will only be active for 30 minutes.",
    resetError:
      "This information is not associated with an existing account. Please recheck the data you entered.",
    idleTitle: "Idle Timeout",
    idleBody: "Logging off due to user inactivity",
    amountRange: "You can enter minimum 100 and maximum 3000.",
    firstName: "Please enter your first name",
    lastName: "Please enter your last name",
    phoneNumberReq: "Please enter your 10-digit phone number",
    cellNumberReq: "Please enter your 10-digit cell phone number",
    messageCategory: "Please select a category",
    description: "Please include a message",
    email: "Please enter a valid email",
    phoneNumber: "Please enter a valid phone number",
    nullDocument: "No documents are available for now.",
    successContactUS: `Thanks for contacting us. Our Customer ${
      IS_LEVEL_UP ? "Care" : "Service"
    } team will follow up with you within two business days.`,
    successPreferencesUpdate: "Your information has been updated successfully.",
    failedPreferencesUpdate:
      "An error occurred and your changes were not saved. Please try again later.",
    // Alert Msg For Payment Method for ACS Debit Card
    debitcard: "Please enter a valid debit card number",
    personName: "Please enter your name",
    billingAddress: "Please enter your billing address",
    city: "Please enter your city",
    state: "Please enter your state",
    expirationDate: "Please enter your expiration date",
    inValidMonth:
      "You cannot pay with an expired card. Please re-enter your expiration date.",
    validateExpirationDate: "Please check the expiration date you entered",
    billingZip: "Please enter your 5-digit billing zip code",
    cardCVV: "Please enter your card’s CVV",
    ABARoutingNumber: "Please enter your 9-digit ABA routing number",
    bankAccountNumber: "Please enter your bank account number",
    routingNumber: "Please enter your 9-digit ABA routing number",
    accountNumAch: "Please enter your bank account number",
    tryAgain:
      "An error occurred and your message was not submitted. Please refresh and try again.",
  },

  //Rewards
  maxlendLevel1: `${IS_FAST_FUND ? "Pro" : "Green"}`,
  st: "st",
  nd: "nd",
  CurrentLevel: "CURRENT LEVEL:",
  NextLevel: "Rewards Level, Next Loan:",
  loans: "Loans",
  loan: "Loan",
  Green: "GREEN",
  Silver: "SILVER",
  Gold: "GOLD",
  Platinum: "PLATINUM",
  GreenReward1: `${
    IS_LEVEL_UP
      ? "Loans up to $2,000. Pay back your "
      : "Loans up to $2,000. Repay your"
  }`,
  GreenReward2: `${
    IS_LEVEL_UP
      ? "loan with no missing or late payments and you could enjoy "
      : IS_HELP_FULL
      ? "loan with no missing or late payments and you could enjoy"
      : "loan in full and on time and you could see "
  }`,
  GreenReward3: "lower rates on your ",
  GreenReward4: " loan.",
  GreenRewardFirst: "loan in full and on time and you could",
  GreenRewardSecond: "see lower rates on your 2",
  GreenRewardThird: "loan.",
  SilverReward: `${
    IS_MAX_LEND
      ? "Loans up to $3,000. You’re moving up. Enjoy access to more cash and lower rates than your Green Level loans."
      : IS_LEVEL_UP
      ? "Loans up to $2,750. You’re moving up. Enjoy access to more cash and lower rates than your Emerald loans."
      : IS_FAST_FUND
      ? "Loans up to $2,750. You’re moving up. Nice. Enjoy lower rates and higher loan amounts, compared to Pro Level."
      : "Loans up to $2,750. You’re moving up.  Enjoy access to more cash and lower rates than your Blue loans."
  }`,
  GoldReward: `${
    IS_MAX_LEND
      ? "Loans up to $3,250. Gold status means you’re eligible to apply for more money and enjoy lower rates than Silver Level."
      : IS_LEVEL_UP
      ? "Loans up to $3,000. Gold status means you’re eligible to apply for larger loans & enjoy lower rates than Silver Level."
      : IS_FAST_FUND
      ? "Loans up to $3,000. Great news! You’ve earned access to higher loan amounts at better rates compared to Select Level."
      : "Loans up to $3,000. Nice work. Gold status means you’re eligible to apply for larger loans & enjoy lower rates than Silver Level."
  }`,
  PlatinumReward: `${
    IS_MAX_LEND
      ? "Loans up to $3,750. Congrats! You’ve reached Platinum, our loftiest level."
      : IS_LEVEL_UP
      ? "Loans up to $3,500. Congrats! You’ve reached Platinum, the highest level in our Rewards program."
      : IS_FAST_FUND
      ? "Loans up to $3,500. Congrats! You’ve attained our highest level."
      : "Loans up to $3,500. Congrats! You’ve reached Platinum, the highest level in our Rewards program."
  }`,
  GreenComplete: `${
    IS_MAX_LEND
      ? "Finish both Green Level loans with no missing or late payments to advance to Silver."
      : IS_LEVEL_UP
      ? "Successfully repay both Emerald loans in full & on time to move up to Silver."
      : IS_FAST_FUND
      ? "Flawlessly finish both Pro Level loans without missing a payment to advance to Select Level."
      : "Flawlessly finish both Blue Level loans without missing a payment to advance to Silver Level."
  }`,
  SilverComplete: `${
    IS_MAX_LEND
      ? "Complete two Silver loans without missing a payment and you’re ready to go for the Gold."
      : IS_LEVEL_UP
      ? "Flawlessly finish two Silver loans without missing a payment and you’re ready to go for the Gold."
      : IS_FAST_FUND
      ? "Pay off 2 Select Level loans in full and on time and you’re ready to step up to Premium Level."
      : "Flawlessly finish  2 Silver Level loans without missing a payment and you’re ready to go for the Gold."
  }`,
  GoldComplete: `${
    IS_MAX_LEND
      ? "Flawlessly finish two Gold loans to move up to our highest level, Platinum."
      : IS_LEVEL_UP
      ? "Successfully complete two Gold loans with no missing payments to advance to Platinum, our highest level."
      : IS_FAST_FUND
      ? "Successfully repay 2 Premium Level loans to move up to our highest level, Elite."
      : "Successfully complete 2 Gold loans with no missing payments to advance to Platinum, our highest level."
  }`,
  PlatinumComplete: `${
    IS_MAX_LEND
      ? "As a Platinum VIP, enjoy access to our highest loan amounts at our best rates. You’ve earned it."
      : IS_LEVEL_UP
      ? "As a Platinum VIP, enjoy access to our largest loan amounts at our best rates. You’ve earned it."
      : IS_FAST_FUND
      ? "As an Elite VIP, enjoy access to our highest loan amounts at our best rates. You’ve earned it."
      : "As a Platinum VIP, enjoy access to our largest loan amounts at our best rates. You’ve earned it."
  }`,
  GreenLoan: "Loans:",
  SilverLoan: "#3 & #4",
  GoldLoan: "#5 & #6",
  PlatinumLoan: "Loan: ",
  GreenOff: "#1 & #2",
  PlatinumOff: "#7 & Beyond",
  Rewards: "REWARDS",
  Howitworks: "How It Works",
  SecureLoan: `It's simple to secure a loan with ${
    IS_MAX_LEND ? "MaxLend" : "Level Up Funding"
  }! Ensure that you meet our minimum loan application requirements, then fill out our application online!`,
  CallfreeFunding: `*${
    IS_MAX_LEND
      ? "Call-Free Funding"
      : IS_LEVEL_UP
      ? "VIP Fast Funding"
      : IS_FAST_FUND
      ? "Rapid Funding"
      : "Simply Sign"
  } is available for eligible returning customers who apply directly at ${
    IS_MAX_LEND
      ? "MaxLend.com"
      : IS_LEVEL_UP
      ? "LevelUpFunding.com"
      : IS_FAST_FUND
      ? "FastFundLending.com"
      : "HelpfulLending.com"
  }. Eligibility restrictions apply. You can call ${
    IS_MAX_LEND
      ? "MaxLend"
      : IS_LEVEL_UP
      ? "Level Up Funding"
      : IS_FAST_FUND
      ? "Fast Fund Lending"
      : "Helpful Lending"
  } at any time with questions or concerns about your loan.`,
  Funding:
    "**Same Day Funding is available on business days where pre-approval, eSignature of the loan agreement and completion of the confirmation call, if a call is required, have occurred by 11:45 a.m. Eastern Time and a customer elects ACH as payment method. Customers who complete this process by 1:30 p.m. Eastern on business days may still receive funds on the same day, but some banks may not disburse the funds until the next business day. Other restrictions may apply. Certain financial institutions do not support same day funded transactions. When Same Day Funding is not available, funding will occur the next business day.",
  ContactUs: "CONTACT US 24/7",
  AppPreferences: "APP PREFERENCES",
  TurnOffFaceID: "Turn off Face ID",
  TurnOffTouchID: "Turn off Touch ID",
  TurnOffFingerID: "Turn off Fingerprint",
  LogInWith: "Sign in with email & password",
  ResetApp: "Reset App",
  DeleteUserData: "Delete all user data",
  TermsService: "Terms of Service",
  PrivacyPolicy: "Privacy Policy",
  Version: "Version",
  myRewards: "Rewards",
  myRewardsInner: `${
    IS_MAX_LEND
      ? "Rewards"
      : IS_LEVEL_UP
      ? "Level Up Rewards"
      : IS_FAST_FUND
      ? "FFL Premier Rewards"
      : "Helpful Lending Rewards"
  }`,
  emerald: `${IS_FAST_FUND ? "Pro" : "Emerald"}`,
  silver: `${IS_FAST_FUND ? "Select" : "SILVER"}`,
  gold: `${IS_FAST_FUND ? "Premium " : "Gold"}`,
  platinum: `${IS_FAST_FUND ? "Elite " : "Platinum"}`,
  myPref: "Preferences",
  myDocs: "Documents",
  CustomerService: `${IS_LEVEL_UP ? "Customer Care " : "Customer Service"}`,
  appPref: "App Preferences",
  logout: "Sign Out",
  FAQ: "FAQ",
  nextLevel: "Next Level: ",

  //Verify Information
  Birthdate: "Birthdate:",
  SocialSecurity: "Social Security #",
  CellPhone: "Cell Phone",
  MainPhone: "Main Phone",
  Address: "Address",
  MainIncomeSource: "Main Income Source",
  EmployerName: "Employer Name",
  PayReceivedVia: "Pay Received Via",
  WorkPhone: "Work Phone",
  NetIncome: "Net Income",
  GetPaid: "I Get Paid",
  UpcomingPaymentDates: "Upcoming Payment Dates",
  PayDate1: "1st Pay Date",
  PayDate2: "2nd Pay Date",
  RoutingNumber: "Routing Number",
  AccountNumber: "Account Number",
  PaymentsFrom: "Payments From",
  call: "Call",
  cancelModal: "Cancel",

  //App Preferences
  disableFaceIdTitle: "Turn off Face ID?",
  disableTouchIdTitle: "Turn off Touch ID?",
  disableFingerprintTitle: "Turn off Fingerprint ID?",
  resetAppConfirmationTitle: "Wipe App Data?",
  resetAppConfirmationMessage:
    "This will delete all existing user data from this app.",

  //  <<<<< =================== LevelUp translation variable Start =========================>>>>>>

  levelUpLevel1: "Emerald",
  webSiteURL: `${
    IS_MAX_LEND
      ? "MaxLend.com"
      : IS_LEVEL_UP
      ? "LevelUpFunding.com"
      : IS_FAST_FUND
      ? "FastFundLending.com"
      : "HelpfulLending.com"
  }`,
  loginFooterCall: `${
    IS_MAX_LEND
      ? "877-936-4336"
      : IS_LEVEL_UP
      ? "833-715-1810"
      : IS_FAST_FUND
      ? "833-845-0966"
      : "833-863-1086"
  }`,

  linkingUrl: IS_MAX_LEND
    ? maxlendSite
    : IS_HELP_FULL
    ? helpfulSite
    : IS_FAST_FUND
    ? fastFundSite
    : IS_LEVEL_UP
    ? levelUpSite
    : maxlendSite,
  stayUpToDateLevelUp: "Don’t miss out on new features & offers.",
  //  <<<<< =================== LevelUp translation variable End =========================>>>>>>
  fastFundCall: "833-845-0966",
  //HelpFulLending
  helpFulCall: "833-863-1086",

  //Rewards
  hflLevel1: "Blue",
};
