export const emailValidate = (email) => {
  let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w\w\w+)+$/;
  if (reg.test(email) === false) {
    return false;
  } else {
    return true;
  }
};

export const phoneNumberValidate = (number) => {
  let reg = /\(?\d{3}\)?-? *\d{3}-? *-?\d{4}/;
  if (reg.test(number) === false) {
    return false;
  } else {
    return true;
  }
};

export const formatMobileNumber = (text) => {
  var cleaned = ("" + text).replace(/\D/g, "");
  var match = cleaned.match(/^(1|)?(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    var intlCode = match[1] ? "+1 " : "",
      number = [intlCode, "", match[2], "-", match[3], "-", match[4]].join("");
    return number;
  }
  return text;
};

export const removeFormattingInNumber = (text) => {
  return text.replace(/-/g, "");
};

export const validCardNumber = (numb) => {
  const regex = new RegExp("^[0-9]{13,19}$");
  if (!regex.test(numb)) {
    return false;
  }
  return luhnck(numb);
};

const luhnck = (val) => {
  let validsum = 0;
  let k = 1;
  for (let l = val.length - 1; l >= 0; l--) {
    let calck = 0;
    calck = Number(val.charAt(l)) * k;
    if (calck > 9) {
      validsum = validsum + 1;
      calck = calck - 10;
    }
    validsum = validsum + calck;
    if (k == 1) {
      k = 2;
    } else {
      k = 1;
    }
  }
  return validsum % 10 == 0;
};

export const validCardCvv = (Cvv) => {
  let reg = /^[0-9]{3,4}$/;
  if (reg.test(Cvv) === false) {
    return false;
  } else {
    return true;
  }
}


export const validCardHolderName = (Name) => {
  let reg = /^[a-zA-Z]+ [a-zA-Z]+$/;
  if (reg.test(Name) === false) {
    return false;
  } else {
    return true;
  }
};

export const validBillingAddress = (Address) => {
  let reg = /^[a-zA-Z0-9\s,.'-]{3,}$/;
  if (reg.test(Address) === false) {
    return false;
  } else {
    return true;
  }
}

export const validCity = (City) => {
  let reg = /^[a-zA-Z]+(?:[\s-][a-zA-Z]+)*$/;
  if (reg.test(City) === false) {
    return false;
  } else {
    return true;
  }
}

export const validBillingZip = (Zip) => {
  let reg = /^(\d)(?!\1+$)\d*$/;
  if (reg.test(Zip) === false) {
    return false;
  } else {
    return true;
  }
}

export const validRouteNum = (Route) => {
    if (Route.length !== 9) {
        return false;
    }
    
    // http://en.wikipedia.org/wiki/Routing_transit_number#MICR_Routing_number_format
    var checksumTotal = (7 * (parseInt(Route.charAt(0),10) + parseInt(Route.charAt(3),10) + parseInt(Route.charAt(6),10))) +
                        (3 * (parseInt(Route.charAt(1),10) + parseInt(Route.charAt(4),10) + parseInt(Route.charAt(7),10))) +
                        (9 * (parseInt(Route.charAt(2),10) + parseInt(Route.charAt(5),10) + parseInt(Route.charAt(8),10)));
    
    var checksumMod = checksumTotal % 10;
    if (checksumMod !== 0) {
        return false;
    } else {
        return true;
    }
};

export const maskedAccountNumberValidator = (accountNumber) => {
  const value = accountNumber.replace(/\b[\dX][-. \dX]+(\d{4})\b/g, function(match, capture) {
    return ("#") + capture;  // For Single asterisk code
  });
  return value;
};

export const maskedMultipleAccountNumberValidator = (accountNumber) => {
  const value = accountNumber.replace(/\b[\dX][-. \dX]+(\d{4})\b/g, function(match, capture) {
     return Array(match.length-3).join("*") + capture;
  });
  return value;
};

export const thousandFormatter =(number) => {
  const THOUSAND_FORMATTER = new RegExp(/\B(?=(\d{3})+(?!\d))/g);
       if (!Boolean(number)) {
           return;
       }
       const numberSplitter = ".";
       if (number.includes(numberSplitter)) {
           const numberToFormat = number.split(numberSplitter);
           return [numberToFormat[0].replace(THOUSAND_FORMATTER, ","), numberToFormat[1]]
               .join(numberSplitter)
               .trim();
       }
       return number.replace(THOUSAND_FORMATTER, ",");
};

export const FixedTwoDigitDecimal = (number) => {
  var t = number;
  number = ( t.indexOf != undefined ) ? (t.indexOf(".") >= 0) ? (t.substr(0, t.indexOf(".")) + t.substr(t.indexOf("."), 2)) : t : t;
  if(isNaN(number)){
    return number;
  }
  else{
    number = parseFloat(t).toFixed(2);
    if(number === "NaN"){
      number = 0.00;
      return number;
    }
    else{
      return number;
    }
  }
};

export const FixedRoundOfNumber = (number) => {
 
  if(isNaN(number)){
    number = 0.00;
    return number;
  }
  else{
    if (Math.round(number*100)/100!=number){      
      var roundedNumber = (Math.floor(number * 100) / 100).toFixed(2);
      return roundedNumber;
    }
    else{
        return number
    }
  }
}

export const textInputSymbolValidate = (addOn) => {
  const regex = new RegExp(/[,-]/g);
  if(regex.test(addOn) === true){
    return addOn.replace(/[,-]/g,'');
  }
  else{
    return addOn
  }
};

