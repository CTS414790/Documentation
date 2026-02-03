/* eslint-disable prettier/prettier */
import {
    LOGIN_USER_DETAILS
  } from '../../actions/login/types.js';

  export const initialState = {
     loginUserDetails : {
        tokenToUse: '',
        firstName: '',
        lastName: '',
        middleName: '',
        custId: 0,
        id: '',
        customerLoginResults: 0,
        claimsIdentity: {
          authenticationType: '',
          isAuthenticated: true,
          actor: '',
          bootstrapContext: '',
          claims: [
            {
              issuer: '',
              originalIssuer: '',
              properties: {
                additionalProp1: '',
                additionalProp2: '',
                additionalProp3: ''
              },
              subject: '',
              type: '',
              value: '',
              valueType: ''
            }
          ],
          label: '',
          name: '',
          nameClaimType: '',
          roleClaimType: ''
        },
        claimsToken: '',
        sessionId: ''
      }
  };

  const loginReducer = (state = initialState, action) => {
      switch (action.type) {
        case LOGIN_USER_DETAILS:
            return {...state, loginUserDetails: action.payload.loginUserdetails};  
        default:
            return state;
      }
  };

  export default loginReducer;
