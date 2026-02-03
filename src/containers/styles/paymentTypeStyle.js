/* eslint-disable prettier/prettier */
import { Dimensions, StyleSheet, Platform } from 'react-native';
import { isIphoneX } from './iPhoneStyles';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import {paymentPlusAmount} from "../../theme/BackgroundColor";
import DeviceInfo from "react-native-device-info";
import { fastFundBundleId, maxlendBundleId } from '../../utils/constant';

const bundleIds = DeviceInfo.getBundleId();
const isiPhoneLarge = isIphoneX();
const { height, width } = Dimensions.get("window");
export default StyleSheet.create({
  innerPlusParentView: {
    width: '100%',
    justifyContent:"flex-end",
    alignItems:"center",
    flexDirection: 'row',
    marginTop: 2,
  },
  innerPlusParent: {
    flexDirection: 'row',
    width: "100%",
  },  
  innerPlusParentView1: {
    justifyContent:"space-around",
    width: bundleIds ===fastFundBundleId ? "70%" : "71.25%",
    alignItems:"center",
    flexDirection: 'row',
    marginTop: bundleIds===fastFundBundleId? 2 : 5,
  },
  reviewPlusChildView: {
    width: bundleIds===fastFundBundleId? "40%" : Platform.OS === "android" ? '50%' : isiPhoneLarge ? '50%' : '60%',
    marginLeft: bundleIds === fastFundBundleId ? Platform.OS === "android" ? '5%' : isiPhoneLarge ? '4%' : '3%' : bundleIds === maxlendBundleId ? Platform.OS === "android" ? '-9%' : isiPhoneLarge ? '-8%' : '-18%' : Platform.OS === "android" ? '5%' : isiPhoneLarge ? '-8%' : '-18%',
  },
  reviewPlusDataView: {
    width:"30%",
    alignItems: 'center',
    marginRight: bundleIds === maxlendBundleId ? Platform.OS === "android" ? '1%' : 0 : Platform.OS === "android" ? '2%' : 0,
  },
  reviewPlusDataViewAdditional: {
    width: '35%',
    alignItems: 'center',
    justifyContent:"space-around",
    flexDirection: 'row',
  },
  plusIconView: {
    width:15,
    height:15,
    top:bundleIds === maxlendBundleId ? -1 : 1,
    marginRight: Platform.OS === "android" ? 6 : isiPhoneLarge ? 10 : 6
  },
  innerPlusTotalParentView: {
    justifyContent:"flex-start",
    alignItems:"center",
    flexDirection: 'row',
    marginTop: 2,
  },
  reviewPlusTotalChildView: {
    width: '65%',
  },
  reviewPlusTotalDataView: {
    width: '35%',
    marginLeft: bundleIds=== fastFundBundleId ? Platform.OS === "android" ? "5%" : "4%" : bundleIds === maxlendBundleId ? Platform.OS === "android" ? "4%" : "5%" : Platform.OS === "android" ? "5%" : "5%",
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent:'center'
  },

  innerNextParentView: {
    justifyContent:"flex-end",
    alignItems:"center",
    flexDirection: 'row',
  },
  innerNextChildView:{
    width:'65%',
  },
  reviewNextDataView: {
    width: '35%',
    right:10,
    
  },

  mainBody: {
    width: width - 25,
  },
  progressIconImage:
  {
    height: 35,
    width: 35,
    resizeMode: 'contain',
    top: 10
  },
  headingStyle: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    top: '3%',

  },
  headingStyle1: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    top: '2%',

  },
  specialText:
  {
    fontSize: Platform.OS === 'android' ? 25 : isiPhoneLarge ? 25 : 22,
  },
  paymentTypeText:
  {
    fontSize: Platform.OS === 'android' ? 20 : isiPhoneLarge ? 20 : 18,
  },
  reviewAuth:
  {
    fontSize: Platform.OS === 'android' ? 24 : isiPhoneLarge ? height === 812 ? 22 : 23.5 : 22,
    textTransform: 'uppercase',
  },
  firstProgressBar: { color: "#000", fontWeight: "bold" },
  secondProgressBar: {
    width: width * 0.1,
    justifyContent: "center",
    alignItems: "flex-start",
  },
  image: {
    width: '50%',
    height: 80,
    resizeMode: 'contain',
    margin: 30,
  },
  center: { alignItems: 'center' },
  backImage: {
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'center',
  },
  NextpayAccordionStyle: {
    borderRadius: 0, borderWidth: 0.5, borderColor: 'transparent', top: '5%', marginBottom: '8%'
  },
  AccordionStyle: {
    borderRadius: 0, borderWidth: 0.5, borderColor: 'transparent', top: '3%'
  },
  PaymentTypeAccordionStyle: {
    borderRadius: 0, borderWidth: 0.5, borderColor: 'transparent', top: '5%', marginBottom: '5%'
  },
  AccordionPayoffStyle: {
    borderRadius: 0, borderWidth: 0.5, borderColor: 'transparent', top: '3%', marginBottom: '3%'
  },
  AccordionSummaryUnactive: {
    flexDirection: 'row', justifyContent: 'space-between',
    fontSize: Platform.OS === 'android' ? 26 : isiPhoneLarge ? 26 : 24,
    marginBottom: 10
  },
  AccordionSummary: {
    flexDirection: 'row',
    fontSize: Platform.OS === 'android' ? 26 : isiPhoneLarge ? 26 : 24,
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 'auto',
    width: Dimensions.get("window").width - 27,
    
  },
  nextOptionAccordionSummary: {
    fontSize: Platform.OS === 'android' ? 26 : isiPhoneLarge ? 26 : 24,
    borderBottomWidth: 0.6,
    // flexDirection: 'row',
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
    paddingLeft: 10
  },

  collapsenextOptionAccordionSummary: {
    fontSize: Platform.OS === 'android' ? 26 : isiPhoneLarge ? 26 : 24,
    borderBottomWidth: 0.6,
    flexDirection: 'row',
    height: 40,
    top: '5%',
    marginBottom: '5%'
  },

  SelectOptionViewSummary: {
    fontSize: Platform.OS === 'android' ? 26 : isiPhoneLarge ? 26 : 24,
    backgroundColor: "#19351e", borderBottomColor: '#f89c00', borderBottomWidth: 0.6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 45
  },
  AccordionSummaryDetail: {
    fontSize: 26,
    borderWidth: 1
  },
  AccordionNextPayoff: {
    fontSize: 26,
  },
  AccordionReset: {
    fontSize: 26,

  },
  AccordionDetailTitle: {
    fontSize: Platform.OS === 'android' ? 16 : isiPhoneLarge ? 17 : 15,
    top: Platform.OS === 'android' ? 0 : isiPhoneLarge ? 0 : 0,
    textTransform: 'uppercase'
  },
  AccordionDetailValue: {
    fontSize: Platform.OS === 'android' ? 14 : isiPhoneLarge ? 18 : 16,
  },
  regularText: {
    fontSize: Platform.OS === 'android' ? 17 : isiPhoneLarge ? 17 : 15,
  },
  subTextWithS: {
    fontSize: Platform.OS === 'android' ? 15 : isiPhoneLarge ? 12 : 12,
  },
  subTextWithP: {
    fontSize: Platform.OS === 'android' ? 15 : isiPhoneLarge ? 14 : 12,
  },
  selectOption: {
    fontSize: Platform.OS === 'android' ? 18 : isiPhoneLarge ? 18 : 18,
  },
  selectOptionActive: {
    fontSize: Platform.OS === 'android' ? 18 : isiPhoneLarge ? 18 : 16,
  },
  payOffValue: {
    fontSize: Platform.OS === 'android' ? 20 : isiPhoneLarge ? 20 : 18,
  },
  dueText: {
    fontSize: Platform.OS === 'android' ? 14 : isiPhoneLarge ? 15 : 13,
    top: Platform.OS === 'android' ? 1 : isiPhoneLarge ? 5 : 5,
  },
  nextPayment: {
    fontSize: Platform.OS === 'android' ? 17 : isiPhoneLarge ? 17 : 15,
    marginLeft: 6
  },
  nextPayment1: {
    fontSize: Platform.OS === 'android' ? 20 : isiPhoneLarge ? 20 : 20,
    marginLeft: 6
  },
  payOffLoanTitle: {
    fontSize: Platform.OS === 'android' ? 17 : isiPhoneLarge ? 17 : 15,
    marginLeft: Platform.OS === 'android' ? 14 : 14
  },
  nextPaymentTitle: {
    fontSize: Platform.OS === 'android' ? 17 : isiPhoneLarge ? 18 : 15,
  },
  paymentPlusValue: {
    fontSize: Platform.OS === 'android' ? 18 : isiPhoneLarge ? 18 : 16,
    right: Platform.OS === 'android' ? 3 : isiPhoneLarge ? 12 : 7,
  },
  enterAmountText: {
    fontSize: Platform.OS === 'android' ? 14 : isiPhoneLarge ? 14 : 13,
  },
  nextPaymentAmt: {
    fontSize: Platform.OS === 'android' ? 18 : isiPhoneLarge ? 18 : 16,
  },
  additionalAmt: {
    fontSize: Platform.OS === 'android' ? 18 : isiPhoneLarge ? 18 : 16,
  },
  totalAmountValue: {
    textTransform: "uppercase",
    fontSize: 20,
  },
  paymentPlusText: {
    fontSize: Platform.OS === 'android' ? 14 : isiPhoneLarge ? 14 : 12,
    textAlign: 'left',
    // opacity:0.8
  },
  loanBalanceValue: {
    fontSize: Platform.OS === 'android' ? 22 : isiPhoneLarge ? 22 : 20,
  },
  payOffLoan: {
    fontSize: 13
  },
  payOffLoanAmount: {
    fontSize: Platform.OS === 'android' ? 18 : isiPhoneLarge ? 18 : 18,
  },
  feeSaving: {
    fontSize: 13
  },
  feeSavingValue: {
    fontSize: 18
  },
  estimatePayValue: {
    fontSize: Platform.OS === 'android' ? 22 : isiPhoneLarge ? 22 : 22,
  },
  estimatePayValueInactive: {
    fontSize: Platform.OS === 'android' ? 20 : isiPhoneLarge ? 20 : 20,
  },
  inputStyle: {
    height: Platform.OS === 'android' ? 40 : 40,
    alignSelf: 'flex-end',
    borderColor: "yellow",
    borderWidth: 1,
    width: Platform.OS === 'android' ? wp('20%') : wp('20%'),
    textAlign: 'center',
    color: 'yellow',
    fontSize: Platform.OS === 'android' ? 18 : isiPhoneLarge ? 18 : 16,
  },
  inputStyle1: {
    height: Platform.OS === 'android' ? 45 : 42,
    alignSelf: 'flex-end',
    width: Platform.OS === 'android' ? wp('24%') : wp('26%'),
    textAlign: 'center',
    color: paymentPlusAmount,
    alignItems: 'center',
    fontSize: Platform.OS === 'android' ? 18 : isiPhoneLarge ? 20 : 18,
  },
  paymentPlusHeader: {
    fontSize: Platform.OS === 'android' ? 18 : isiPhoneLarge ? 18 : 16,
  },
  ReviewPayFrom: {
    fontSize: Platform.OS === 'android' ? 15 : isiPhoneLarge ? 15 : 13,
    height: 45,
    marginTop: 5,
  },
  ReviewPayText: {
    fontSize: Platform.OS === 'android' ? 16 : isiPhoneLarge ? 18 : 16,
  },
  MultiReviewPayText: {
    fontSize: Platform.OS === 'android' ? 18 : isiPhoneLarge ? 18 : 18,
    marginBottom: 3,
    marginTop: 3,
  },
  ReviewPayTextPayOff: {
    fontSize: Platform.OS === 'android' ? 16 : isiPhoneLarge ? 18 : 18,
    marginBottom: bundleIds === maxlendBundleId ? Platform.OS === 'android' ? 5 : isiPhoneLarge ? 5 : 0 : Platform.OS === 'android' ? 10 : isiPhoneLarge ? 10 : 10,
  },
  CheckingAcctText: {
    fontSize: Platform.OS === 'android' ? 16 : isiPhoneLarge ? 17 : 17,
    textTransform: 'uppercase'
  },
  CheckingAcctText2: {
    fontSize: Platform.OS === 'android' ? 16 : isiPhoneLarge ? 18 : 16,
  },
  DebitAuthorizeView: {
    fontSize: Platform.OS === 'android' ? 26 : isiPhoneLarge ? 26 : 24,
    marginTop: 5,
  },
  DebitPayOffAuthorizeView: {
    fontSize: Platform.OS === 'android' ? 26 : isiPhoneLarge ? 26 : 24,
    marginTop: 5,
  },
  ACHPayOffAuthorizeView: {
    fontSize: Platform.OS === 'android' ? 26 : isiPhoneLarge ? 26 : 24,
    marginTop: 5,
  },
  AuthorizeView: {
    fontSize: Platform.OS === 'android' ? 26 : isiPhoneLarge ? 26 : 24,
    marginTop: 5,
    height: Platform.OS === "android" ? height * 0.14 : isiPhoneLarge ? height * 0.135 : height * 0.145,
  },
  AuthorizeViewGoodStanding: {
    fontSize: Platform.OS === 'android' ? 26 : isiPhoneLarge ? 26 : 24,
    marginTop: 5,
  },
  AuthorizeViewGoodStandingPayOff: {
    fontSize: Platform.OS === 'android' ? 26 : isiPhoneLarge ? 26 : 24,
    marginTop: 5,
  },

  CheckAuthorizeView: {
    fontSize: Platform.OS === 'android' ? 26 : isiPhoneLarge ? 26 : 24,
    marginTop: 5,
    height: Platform.OS === "android" ? height * 0.19 : isiPhoneLarge ? height * 0.16 : height * 0.19,
  },
  ReviewBalanceText: {
    fontSize: 13,
  },
  ReviewBalanceAmt: {
    fontSize: Platform.OS === 'android' ? 18 : isiPhoneLarge ? 18 : 16,
  },
  ReviewBalanceAmtPay: {
    fontSize: Platform.OS === 'android' ? 18 : isiPhoneLarge ? 18 : 16,
    right: Platform.OS === 'android' ? 0 : 20, 
  },
  ReviewBalanceAmtPayACH: {
    fontSize: Platform.OS === 'android' ? 18 : isiPhoneLarge ? 18 : 16,
    right: Platform.OS === 'android' ? 0 : 12
  },
  ReviewBalanceAmtGoodStanding: {
    fontSize: Platform.OS === 'android' ? 18 : isiPhoneLarge ? 18 : 16,
  },
  ReviewPayOffText: {
    fontSize: Platform.OS === "android" ? 19 : 17,    
  },
  ReviewPayOffTextTitle: {
    fontSize: Platform.OS === 'android' ? 19 : isiPhoneLarge ? 19 : 17,
    textAlign:'right'
  },
  ReviewPayOffAmt: {
    fontSize: Platform.OS === 'android' ? 20 : isiPhoneLarge ? 20 : 18,
    textAlign:'right'
  },
  ReviewTotalPayAmt: {
    fontSize: Platform.OS === 'android' ? 19 : isiPhoneLarge ? 19 : 18,
  },
  AdditionalAmtValue: {
    fontSize: Platform.OS === 'android' ? 17 : isiPhoneLarge ? 17 : 16,
  },
  ReviewPayoffPaymentDate: {
    fontSize: Platform.OS === 'android' ? 13 : isiPhoneLarge ? 13 : 11,

  },
  paymentTypyeHeadBody: {
    alignItems: "center", justifyContent: "center"
  },
  nextPaymentView: {
    width: width - 38, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'
  },
  paymentPlusContMainView: {
    flexDirection: "row",
    height: height / 18,
    width: width - 25,
    justifyContent: "space-between",
    alignItems: "center",
    // opacity: 1
  },
  paymentPlusContHeaderView: {
    height: height / 29.5, flexDirection: 'row', justifyContent: 'center', alignItems: 'center'
  },
  dropDownImageView: {
    marginLeft: '50%', 
    marginTop: Platform.OS === "android" ? 10 : isiPhoneLarge ? 5 : 8
  },
  cancelClickedArrow: {
    marginLeft: '40%', 
    height : height * 0.052,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 3,
  },
  dropdownImage: {
    height: height * 0.014,
    width: 20,
    resizeMode: "contain",
  },
  dollertextView: {
    flexDirection: 'row', borderWidth: 0.5
  },
  totalPaymentView: {
    width: '100%',
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  feeSavingsView: {
    paddingRight: Platform.OS === 'android' ? 10 : isiPhoneLarge ? 0 : 5,
    width: Platform.OS === 'android' ? null : isiPhoneLarge ? Dimensions.get('window').width * 0.62 : Dimensions.get('window').width * 0.62,
    justifyContent:Platform.OS === 'android' ? null : 'center',
    alignItems:Platform.OS === 'android' ? null : 'center',
  },
  boxViewHeight: {
    height: 45
  },
  amountDateView: {
    flexDirection: 'row', alignItems:'center',marginRight: '2%'
  },
  amountDateTextView: {
    alignItems:'center',
    alignSelf:'center',
    marginLeft:Platform.OS === 'android' ? '3%' : isiPhoneLarge ? '0%' : '1%',
    flexDirection:'row'
  },

  amountTextView: {
    alignSelf:'flex-start',
  },
    
  DebitDateView: {
    flexDirection: 'row', marginRight:'2%', alignItems:'center'
  },
  editIcon: {
    height: height * 0.015,
    width: 25,
    resizeMode: "contain",
  },
  AchEditIcon:{
    height: height * 0.015,
    width: 25,
    resizeMode: "contain",
    right:Platform.OS === 'android' ? 4 : 0,
  },
  totalPayTextView: {
    flexDirection: 'row', marginRight: 8
  },
  alignContentView: {
    justifyContent: 'flex-end', alignItems: 'flex-end',
    width: Platform.OS === "android" ? Dimensions.get("window").width * 0.519 : isiPhoneLarge ? height === 812 ? Dimensions.get("window").width * 0.54 :  Dimensions.get("window").width * 0.505 : Dimensions.get("window").width * 0.55,
  },
  currentBalEditIcon: {
    height: height * 0.015,
    width: 25,
    resizeMode: "contain",
  },
  flexAlignView: {
    flexDirection: 'row',
  },
  AchFlexAlignView: {
    flexDirection: 'row',
    marginRight:Platform.OS === "android" ? "0%" : isiPhoneLarge ? height=== 926 ? "0.8%" : "0%" : "-0.5%",
    alignItems:'center',
  },
  AchFlexAlignViewPayOff: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  ACHPayOffMethod: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  reviewBalView: {
    flexDirection: 'row', marginLeft: '2%',alignItems:'center',justifyContent: 'center'
  },
  dateEditIcon: {
    height: height * 0.015,
    width: 25,
    resizeMode: "contain",
    top: bundleIds === maxlendBundleId ? Platform.OS === 'android' ? 1 : isiPhoneLarge ? 0 : 0 : Platform.OS === 'android' ? 1 : isiPhoneLarge ? -1 : -1,
  },
  repaymentAmtView: {
    flexDirection: 'row', alignItems:'center'
  },
 
  checkingActEditIcon: {
    height: height * 0.015,
    width: 25,
    resizeMode: "contain",
    right: 6
  },
  agreeButtonImage:{
    height:40, resizeMode:'contain',marginTop: 5
  },
  paymentAmtText:{
    fontSize: Platform.OS === 'android' ? 13 : isiPhoneLarge ? 13 : 13,
    textTransform: 'uppercase',
    marginLeft: Platform.OS === 'android' ? '-4%' : isiPhoneLarge ? '4.5%' : '6%',
    marginTop: Platform.OS === 'android' ? 1.5 : -1,
  },
  delinquencyPaymentAmtText: {
    fontSize: Platform.OS === 'android' ? 13 : isiPhoneLarge ? 13 : 13,
    textTransform: 'uppercase',
    marginLeft: Platform.OS === 'android' ? '-7.5%' : height === 812 ? '0%' : isiPhoneLarge ? '2.5%' : '1%',
    marginTop: 4,
  },
  totalPayView:{
    marginLeft: Platform.OS === 'android' ? '3%' : isiPhoneLarge ? '3%' : '3%',
  },
  reviewAmtView:{
     alignItems:'center'
  },
  ViewWidth:{ width: Platform.OS === 'android' ? '15%' : isiPhoneLarge ? '15%' : '15%'},
  paymentTextView:{
    alignSelf:'center', left:Platform.OS === 'android' ? 2 : isiPhoneLarge ? 5 : 5, flexDirection:'row'
  },
  spacer: {
    height:'3%'
  }
});
