/* eslint-disable prettier/prettier */
import { STORED_HOME_DATA } from "../../actions/home/types.js";

export const initialState = {
   storedHomeData: ''
};

const homeReducer = (state = initialState, action) => {
  switch (action.type) {
    case STORED_HOME_DATA:
      return { ...state, storedHomeData: action.payload.storedHomeData };
    default:
      return state;
  }
};

export default homeReducer;
