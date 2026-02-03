import Moment from "moment";
import { DynamicAlert } from '../components/Alert';

export const dateValidate = (paymentMode, holidayList, date) => {   
        let today = new Date();
       if(paymentMode === 'A'){
            var validDay = Moment(date).add(0, 'day');
            var dow = validDay.day();
            // logic for validate holiday & weekends date
            if(holidayList !== undefined){
                for(let i=0; i < holidayList.length; i++){
                  if(holidayList[i].split('T', 1)[0] === Moment(date).format("YYYY-MM-DD")){
                    DynamicAlert('', 'The payment date you selected is not allowed because it falls on a weekend or holiday. Please schedule your payment on a banking business day.');
                    return 'HOLIDAY';
                  }
                } 
            }
            if(dow === 6 || dow === 0){
                DynamicAlert('', 'The payment date you selected is not allowed because it falls on a weekend or holiday. Please schedule your payment on a banking business day.');
                return 'WEEKEND';
            }    
            return validDay;   
        } else if(paymentMode === 'D') {
            return today;  
        }
     
}        