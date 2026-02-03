/* eslint-disable prettier/prettier */
import {
  USER_DETAILS,
  } from '../../actions/user/types.js';

  export const initialState = {
    userdetails:{
      tokenToUse: '',
      validEmail: false,
      multiUser: false,
      users: [
        {
          firstName: '',
          lastName: '',
          customerId: '',
          userId: 0,
          dob: '',
          custSSN: ''
        }
      ]
    }
      
  };

  const userReducer = (state = initialState, action) => {
      switch (action.type) {
        case USER_DETAILS:
            return {...state, userdetails: action.payload.userdetails};  
        default:
            return state;
      }
  };

  export default userReducer;
