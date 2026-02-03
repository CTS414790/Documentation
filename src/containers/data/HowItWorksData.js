// import {} from "../../images/SLCImages/How.png"
import DeviceInfo from "react-native-device-info";
import { maxlendBundleId,levelUpBundleId,fastFundBundleId, helpFulBundleId } from "../../utils/constant";

const bundleIds = DeviceInfo.getBundleId();
 const CaroualData=
  [{
    num: "1",
    title: "LOG IN",
    header: `It's simple to find out how much you qualify for with ${bundleIds === maxlendBundleId ? 'MaxLend':bundleIds === levelUpBundleId ?  'Level Up Funding':bundleIds === fastFundBundleId ?'Fast Fund Lending': 'Helpful Lending'}. Just follow these easy steps:`,
    img : `${bundleIds === fastFundBundleId ?require ("../../images/FastFundImages/How_It_Works/MPIL_Phone_02.png"):bundleIds === levelUpBundleId ? require("../../images/SharedImages/HowItWorks/phone_header.png"): bundleIds === helpFulBundleId ?require ("../../images/HelpFulLendingImages/How_It_Works/Page1.png"):require("../../images/SLCImages/HowItWorks/Page1.png") }`,
    subHeader : `${bundleIds === maxlendBundleId ? 'Log in at MaxLend.com for our convenient VIP Loan Application.' :bundleIds === levelUpBundleId ?'Log in at LevelUpFunding.com for our convenient VIP Loan Application.':bundleIds === fastFundBundleId ?'Log in at FastFundLending.com for our convenient VIP Loan Application.':'Log in at HelpfulLending.com for our convenient VIP Loan Application.'} `,
    subPara : `${bundleIds === maxlendBundleId ? "Just tell us how much you want, confirm your info & submit. You’ll find out right away if you’re conditionally approved": 'Just tell us how much you want, confirm your info & submit. You’ll find out right away if you’re conditionally approved'}.`
  },
  {
    num: "2",
    title: "eSign",
    header: `It's simple to find out how much you qualify for with ${bundleIds === maxlendBundleId ? 'MaxLend':bundleIds === levelUpBundleId ?  'Level Up Funding':bundleIds === fastFundBundleId ?'Fast Fund Lending': 'Helpful Lending'}. Just follow these easy steps:`,
    img :`${bundleIds === fastFundBundleId ?require ("../../images/FastFundImages/How_It_Works/personal_info.png"):bundleIds === levelUpBundleId ?require("../../images/SharedImages/HowItWorks/personal_info.png"):bundleIds === helpFulBundleId ?require ("../../images/HelpFulLendingImages/How_It_Works/Page2.png"):require("../../images/SLCImages/HowItWorks/Page2.png")}`,
    subHeader :"Review & eSign your loan documents.",
    subPara : `${bundleIds === maxlendBundleId ? "Some VIPs may also need a confirmation call - but some will be eligible for Call-Free Funding.* If you can skip the call, you'll see messaging about it when you eSign":bundleIds === levelUpBundleId ? 'Some VIPs will be eligible for VIP Fast Funding,* enabling them to skip the confirmation call. You’ll find out when you eSign whether you need a confirmation call':bundleIds === fastFundBundleId ?'Some VIPs will be eligible for Rapid Funding,* enabling them to skip the confirmation call. You’ll find out when you eSign whether you need a confirmation call': 'Some VIPs will be eligible for Simply Sign,* enabling them to skip the confirmation call. You’ll find out when you eSign whether you need a confirmation call.'}.`
  },
  {
    num: "3",
    title: "CASH ARRIVES",
    header: `It's simple to find out how much you qualify for with ${bundleIds === maxlendBundleId ? 'MaxLend':bundleIds === levelUpBundleId ?  'Level Up Funding':bundleIds === fastFundBundleId ?'Fast Fund Lending': 'Helpful Lending'}. Just follow these easy steps:`,
    // img : require("../../images/SharedImages/HowItWorks/bank_deposit.png"),
    img : `${bundleIds === fastFundBundleId ?require ("../../images/FastFundImages/How_It_Works/Mask_Group_1729.png"):bundleIds === levelUpBundleId ?require("../../images/SharedImages/HowItWorks/bank_deposit.png"):bundleIds === helpFulBundleId ?require ("../../images/SharedImages/HowItWorks/bank_deposit.png"):require("../../images/SharedImages/HowItWorks/bank_deposit.png")}`,
    subHeader : "Now the part you've been looking forward to:",
    subPara : "Cash arrives in your bank account as soon as today.**"
  },
  {
    num: "4",
    title: "LOG IN",
    header: "Basic Requirements",
    para: `Here are some of the basic requirements to apply for a  ${bundleIds === maxlendBundleId ? 'MaxLend':bundleIds === levelUpBundleId ? 'Level Up Funding':bundleIds === fastFundBundleId ? 'Fast Fund Lending': 'Helpful Lending'} loan. You must:`,
    img : `${bundleIds === fastFundBundleId ?require ("../../images/FastFundImages/How_It_Works/requirement_image.png"):bundleIds === helpFulBundleId ?require ("../../images/HelpFulLendingImages/How_It_Works/Page4.png"):bundleIds === levelUpBundleId ?require ("../../images/LUFImages/How_It_Works/Page4.png"):require("../../images/SharedImages/HowItWorks/maxlend4Image.png")}`,
    subHeader : "Helpful documents to have when applying:",
    subPara : "1. A check or bank statement, for your bank routing and account numbers.\n2. A recent paycheck stub, for your take-home pay amount and your pay dates.\n3. Your employer's address & phone number.",
   }]



export default CaroualData