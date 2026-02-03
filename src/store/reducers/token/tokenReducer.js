/* eslint-disable prettier/prettier */
import {
    STORED_TOKEN,
  } from '../../actions/token/types.js';

  export const initialState = {
    token: null
  };

  const tokenReducer = (state = initialState, action) => {
      switch (action.type) {
        case STORED_TOKEN:
            return {...state, token: action.payload.token};  
        default:
            return state;
      }
  };

  export default tokenReducer;
