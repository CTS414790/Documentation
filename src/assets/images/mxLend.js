import DeviceInfo from "react-native-device-info";
import { levelUpBundleId } from '../../utils/constant';

const bundleIds = DeviceInfo.getBundleId();
const images = {
  maxLend: {
    //App Background
    NoScroll_App_BG: require("../../images/SLCImages/Backgrounds/NO_scroll_bg.png"),
    WithScroll_App_BG: require("../../images/SLCImages/Backgrounds/APP_BG.png"),
    connectionErrorBG:  require("../../images/SLCImages/Backgrounds/connection_error.png"),
    
    // For Login
    LoginBG: require("../../images/SLCImages/Backgrounds/NO_scroll_bg.png"),
    AppBG:require("../../images/SLCImages/Backgrounds/NO_scroll_bg.png"),
    HomeStatusBG: require("../../images/SLCImages/Backgrounds/generic_bg.png"),
    LoanScheduleBG: require("../../images/SLCImages/Backgrounds/paid_iconsB.png"),
    LoanScheduleACSBG: require("../../images/SLCImages/Backgrounds/ACS_scroll.png"),
    ML_logo_login: require("../../images/SLCImages/Logos/ML_logo_login.png"),
    Email_user_icon: require("../../images/SLCImages/Login_assets/Email_icon.png"),
    password_lock_icon: require("../../images/SLCImages/Login_assets/lock_icon.png"),
    eye_icon_off: require("../../images/SLCImages/Eye_Icon_Assets/eye_disabled.png"),
    eye_icon: require("../../images/SLCImages/Eye_Icon_Assets/eye_icon.png"),
    face_id_icon: require("../../images/SLCImages/Face_ID_Icon/face_id_icon.png"),
    Enter_Password: require("../../images/SLCImages/Login_assets/Enter_Password.png"),
    Login_button: require("../../images/SLCImages/Login_assets/Login_button.png"),
    SignIn: require("../../images/SLCImages/Login_assets/sign_in_btn_active.png"),
    ssnIcon: require("../../images/SLCImages/Login_assets/ssn_icon.png"),
    fingerPrintIcon : require("../../images/SLCImages/Face_ID_Icon/fingerprint_icon.png"),

    // For Forgot Password
    ML_logo_white: require("../../images/SLCImages/Logos/ML_logo_white.png"),
    Arrow_left_white: require("../../images/SLCImages/Arrows/Arrow_left_white.png"),
    pass_cal_icon: require("../../images/SLCImages/Reset_Password_Assets/dob_icon.png"),
    Send_email: require("../../images/SLCImages/Reset_Password_Assets/Send_email.png"),
    Reset_password: require("../../images/SLCImages/Reset_Password_Assets/Reset_my_pass_button.png"),

    // For Login Footer
    HIW_gears_white: require("../../images/SLCImages/Bottom_Link_Icons/HIW_gears_white.png"),
    Rewards_icon_white: require("../../images/SLCImages/Bottom_Link_Icons/Rewards_icon_white.png"),
    Rewards_icon_Green: require("../../images/SLCImages/Header/rewards_icon_header.png"),
    FAQ_question_mark: require("../../images/SLCImages/Bottom_Link_Icons/FAQ_question_mark.png"),
    Apply_check_mark: require("../../images/SLCImages/Bottom_Link_Icons/Apply_check_mark.png"),

    //App Header
    PhoneIcon: require("../../images/SLCImages/Header/Call_icon.png"),
    HeaderNotification: require("../../images/SLCImages/Header/bell_icon.png"),
    CloseIcon: require("../../images/LUFImages/Header/close_icon.png"),
    deleteIcon: require("../../images/SLCImages//Notifications/delete.png"),
    dots: require("../../images/SLCImages/Notifications/dots.png"),
    whiteDots :require("../../images/LUFImages/Notifications/whiteDots.png"),
    belIcon: require("../../images/SLCImages/Notifications/bell_icon.png"),
    leftArrow : require("../../images/SharedImages/Notifications/Chevron_left_icon_white.png"),


    // For Home
    Progress_icon_full: require("../../images/SLCImages/Home/Progress_icon_full.png"),
    Right: require("../../images/SLCImages/Home/Right.png"),
    Left: require("../../images/SLCImages/Home/Left.png"),
    homeAlertWhite: require("../../images/SLCImages/Home/Alert_icon_white.png"),
    homeAlertRed: require("../../images/SLCImages/Home/alert_icon_red.png"),
    Call_now_button: require("../../images/SLCImages/Home/Call_now_button.png"),
    Pay_Schedule__check_single: require("../../images/SLCImages/Home/Pay_Schedule__check_single.png"),

    // For Loan
    Main_app_BG: require("../../images/SLCImages/Backgrounds/Main_app_BG.png"),
    Pay_Schedule_non_active_1: require("../../images/SLCImages/Payment/Pay_Schedule_non_active_1.png"),
    Pay_Schedule_non_active_2: require("../../images/SLCImages/Payment/Pay_Schedule_non_active_2.png"),
    Call: require("../../images/SLCImages/Payment/Call.png"),
    PaidOffCircleLoanSch: require("../../images/SLCImages/LoanScheduleIconTray/Group3064.png"),

    // For Loan Schedule
    InactiveIconTray: require("../../images/SLCImages/LoanScheduleIconTray/IconKeyDownArrow.png"),
    ActiveIconTray: require("../../images/SLCImages/LoanScheduleIconTray/IconKeyUpArrow.png"),
    PayReceived: require("../../images/SLCImages/LoanScheduleIconTray/Paid_no_numbers.png"),
    DueDate: require("../../images/SLCImages/Payment/Payschedule_due_date_icon.png"),
    MissPayment: require("../../images/SLCImages/LoanScheduleIconTray/missed_payment_icon.png"),
    InterestAcc: require("../../images/SLCImages/Payment/Payschedule_interest_icon.png"),
    RegPayment: require("../../images/SLCImages/LoanScheduleIconTray/regular_payment.png"),
    PayAmount: require("../../images/SLCImages/LoanScheduleIconTray/KEY_payment_amount_icon.png"),
    PrincipalBal: require("../../images/SLCImages/Payment/Payschedule_balance_icon.png"),
    CurPayment: require("../../images/SLCImages/LoanScheduleIconTray/current_payment_icon.png"),
    PaidCircle: require("../../images/SLCImages/LoanScheduleIconTray/Paid_no_numbers.png"),
    GreenDownArw: require("../../images/SLCImages/Payment/Chevron_down_icon_white.png"),
    WhiteLeftArrow: require("../../images/LUFImages/Payment/Chevron_up_icon_white.png"),
    PaidNoNum: require("../../images/SLCImages/LoanScheduleIconTray/Paid_no_numbers.png"),
    DarkKeyPay: require("../../images/SLCImages/LoanScheduleIconTray/KEY_payment_amount_icon.png"),
    DarkKeyPay2: require("../../images/SLCImages/LoanScheduleIconTray/KEY_payment_amount_icon.png"),
    loanSchedulePayment: require("../../images/SLCImages/LoanScheduleIconTray/KEY_payment_amount_icon3.png"),
    PayscheduleBalance : require("../../images/SLCImages/Payment/Payschedule_balance_icon.png"),
    GrayInterestAcc: require("../../images/SLCImages/Payment/Payschedule_interest_icon.png"),
    WhiteInterestAcc: require("../../images/SLCImages/LoanScheduleIconTray/white_key_interest_icon.png"),
    LoanTrayDueDate: require("../../images/SLCImages/Payment/Payschedule_due_date_icon.png"),

    // For Customer Service
    message: require("../../images/SLCImages/Login_assets/Email_icon.png"),
    send: require("../../images/SLCImages/CustomerService/button.png"),
    
    // For Preferences
    SaveChanges: require("../../images/SLCImages/Preferences/SaveChanges.png"),
    SaveChangesLight: require("../../images/SLCImages/Preferences/SaveChanges.png"),
    pencil: require("../../images/SLCImages/Preferences/Pencil.png"),
    ClosePreferences: require("../../images/SLCImages/Preferences/Close.png"),
    CloseBlack: require("../../images/SLCImages/Preferences/CloseBlack.png"),
    arrowDown: require("../../images/SLCImages/Preferences/white_chevron_down.png"),
    crossIcon: require("../../images/SharedImages/Document/whiteCrose.png"),
    // For Documents
    documentIconTray: require("../../images/SharedImages/Document/documents_icon_key_dropdown.png"),
    documentIconKey: require("../../images/SLCImages/Payment/icon_key_icon.png"),
    documentFunded: require("../../images/SharedImages/Document/Date_funded_icon.png"),
    documentPayOff: require("../../images/SharedImages/Document/Payoff_date.png"),
    documentLoan: require("../../images/SharedImages/Document/loan_amount_icon.png"),
    documentLoanNum: require("../../images/SharedImages/Document/loan_number_icon.png"),
    documentLoanCount: require("../../images/SharedImages/Document/regular_payment.png"),
    documentFundedListView: require("../../images/SharedImages/Document/Date_funded_icon.png"),
    documentPayOffListView: require("../../images/SharedImages/Document/Payoff_date.png"),
    documentLoanListView: require("../../images/SharedImages/Document/loan_amount_icon.png"),
    documentLoanNumListView: require("../../images/SharedImages/Document/loan_number_icon.png"),

    // For Menu
    documentMenu: require("../../images/SLCImages/Menu/Docs_icon.png"),
    prefMenu: require("../../images/SLCImages/Menu/my_pref_icon.png"),
    customerServiceMenu: require("../../images/SLCImages/Menu/customer_service_icon.png"),
    userIcon: require("../../images/SLCImages/Menu/user_icon.png"),
    appPref: require("../../images/SLCImages/Menu/app_pref_icon.png"),
    logout: require("../../images/SLCImages/Menu/Log_Out_icon.png"),
    howItWorksMenu: require("../../images/SLCImages/Menu/How_it_works.png"),
    howItWorksRightArrow: require("../../images/SLCImages/Home/Right.png"),
    howItWorksLeftArrow: require("../../images/SLCImages/Home/Left.png"),
    rewardsMenu: require("../../images/SLCImages/Menu/my_rewards_icon.png"),
    FAQMenu : require("../../images/SLCImages/Menu/FAQ_icon.png"),
    reset : require("../../images/SLCImages/Menu/reste_app_icon.png"),

    // For Welcome Header
    Green1_rewards: require("../../images/SLCImages/Welcome/Green1_rewards_icon_header.png"),
    Silver_rewards: require("../../images/SLCImages/Welcome/Silver_rewards_icon_header.png"),
    Gold_rewards: require("../../images/SLCImages/Welcome/Gold_rewards_icon_header.png"),
    Platinum_rewards: require("../../images/SLCImages/Welcome/Platinum_rewards_icon_header.png"),
    rewards_bg: require("../../images/SLCImages/Welcome/rewards_bg.png"),

    // For Header
    HeaderLogo: require("../../images/SLCImages/Header/HeaderLogo.png"),
    notifications_icon: require("../../images/SLCImages/Header/notifications_icon.png"),
    HeaderCall: require("../../images/SLCImages/Header/Call_icon.png"),


    // For Footer
    ChevronLeftIcon:require("../../images/SLCImages/Payment/Chevron_left_icon_white.png"),
    ChevronRightIcon:require("../../images/SLCImages/Payment/Chevron_right_icon_white.png"),
    ChevronUpIcon : require("../../images/SLCImages/Payment/Chevron_up_icon_white.png"),
    DocsRightIcon:require("../../images/SLCImages/Payment/Chevron_right_icon_white.png"),
    HeaderText: "Repayment Process",
    HomeInactive1: require("../../images/SLCImages/Footer/Home_inactive.png"),
    HomeInactive: require("../../images/SLCImages/Footer/Home_inactive.png"),
    HomeActive1: require("../../images/SLCImages/Footer/Home_active.png"),
    HomeActive: require("../../images/SLCImages/Footer/Home_active.png"),
    LoanInactive: require("../../images/SLCImages/Footer/Loan_schedule_deactive.png"),
    LoanActive: require("../../images/SLCImages/Footer/loneScheduleActive.png"),
    PaymentInactive: require("../../images/SLCImages/Footer/Payments_not_active.png"),
    PaymentActive: require("../../images/SLCImages/Footer/Payments_icon_active.png"),
    MenuInactive: require("../../images/SLCImages/Footer/menu_inactive.png"),
    MenuActive: require("../../images/SLCImages/Footer/menu_active_close.png"),
    MenuInner: require("../../images/SLCImages/Footer/MenuInner.png"),

    //Rewards
    GoldTab: require("../../images/SLCImages/Rewards/rewards_gold_tab.png"),
    GreenTab: require("../../images/SLCImages/Rewards/rewards_green_tab.png"),
    SilverTab: require("../../images/SLCImages/Rewards/rewards_silver_tab.png"),
    PlatinumTab: require("../../images/SLCImages/Rewards/rewards_platinum.png"),
    GoldOpen: require("../../images/SLCImages/Rewards/rewards_gold_open.png"),
    GreenOpen: require("../../images/SLCImages/Rewards/rewards_green_open_solo.png"),
    SilverOpen: require("../../images/SLCImages/Rewards/rewards_silver_open_solo.png"),
    PlatinumOpen: require("../../images/SLCImages/Rewards/rewards_plat_open_solo.png"),
    PreferredReward: require("../../images/SLCImages/Rewards/ML_preferred_rewards_logo.png"),
    OpenReward: require("../../images/SLCImages/Rewards/rewards_open.png"),
    EmeraldStar: bundleIds === levelUpBundleId ?  require("../../images/SharedImages/Rewards/emeralrd_star.png"): require("../../images/SLCImages/Rewards/rewards_tab_green.png"),
    SilverStar:  bundleIds === levelUpBundleId ?  require("../../images/SharedImages/Rewards/silver_star.png"):  require("../../images/SLCImages/Rewards/rewarde_tab_silver.png"),
    GoldStar: bundleIds === levelUpBundleId ?  require("../../images/SharedImages/Rewards/gold_star.png"): require("../../images/SLCImages/Rewards/rewarde_tab_gold.png"),
    PlatinumStar: bundleIds === levelUpBundleId ? require("../../images/SharedImages/Rewards/plat_star.png"):  require("../../images/SLCImages/Rewards/rewards_tab_platinum.png"),

    //Payment Type
    ContinueInactive: require("../../images/SLCImages/buttons/Continue_inactive.png"),
    Done: require("../../images/SLCImages/buttons/done_button.png"),
    Close: require("../../images/SLCImages/buttons/close_button.png"),
    SubmitPayment: require("../../images/SLCImages/buttons/submit_payment_active.png"),
    SubmitPaymentInactive: require("../../images/SLCImages/buttons/submit_playment_inactive.png"),
    SeePayOff: require("../../images/SLCImages/buttons/see_payoff_button.png"),
    Exclamation: require("../../images/SLCImages/buttons/Exclamation_orange.png"),
    RedExclamation: require("../../images/SLCImages/Home/alert_icon_red.png"),
    PlusGreen: require("../../images/SLCImages/buttons/plus_green.png"),
    PlusGrey: require("../../images/SLCImages/buttons/plus_orange.png"),
    PlusOrange: require("../../images/SLCImages/buttons/plus_orange.png"),
    DropDownOrange: require("../../images/SLCImages/buttons/cheveron_orange.png"),
    DebitPaymentMethod: require("../../images/SLCImages/Payment/DebitNew.png"),
    DebitSlash: require("../../images/SLCImages/Payment/debitSlash.png"),
    RedX: require("../../images/SLCImages/buttons/red_X.png"),
    ACHPaymentMethod: require("../../images/SLCImages/Payment/ml_check.png"),
    DateCalender: require("../../images/SLCImages/Payment/cal_outline_green.png"),
    DateCalenderInac: require("../../images/SLCImages/Payment/cal_inactive.png"),
    dollarIcon:require("../../images/SLCImages/Document/dollar.png"),
    editIcon:require("../../images/SLCImages/buttons/ml_app_edit_icon.png"),
    agreeBtn:require("../../images/SLCImages/buttons/ML_app_Popup_agree.png"),
    dropdownWhiteIcon:require("../../images/SLCImages/Payment/Chevron_down_icon_white.png"),
    DateCalInactive: require("../../images/SLCImages/Payment/cal_inactive.png"),
    DateCalActive: require("../../images/SLCImages/Payment/cal_outline_green.png"),
    payOffToAmountDropDown: require("../../images/SLCImages/Chevron_icons/orange_chevrons/Chevron_down_icon_color.png"),
    debitDropDownIcon: require("../../images/SLCImages/Chevron_icons/orange_chevrons/Chevron_down_icon_color.png"),

    arrowUpIcon: require("../../images/SLCImages/Chevron_icons/orange_chevrons/Chevron_up_icon_color.png"),
    arrowUpIconChargeOffSelect: require("../../images/SLCImages/Chevron_icons/orange_chevrons/Chevron_up_icon_color.png"),


    //ChargeOff Payment Method
    selectDownarw: require("../../images/SLCImages/buttons/cheveron_orange.png"), 

  },
  blueStar: {},
};

export default images;
