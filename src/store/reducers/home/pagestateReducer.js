/* eslint-disable prettier/prettier */
import { STORED_PAGE_STATE, VALIDATE_UNSAVED_CHANGES } from "../../actions/home/types.js";

export const initialState = {
   storedPageState: '',
   hasUnsavedChanges: false,
};

const pagestateReducer = (state = initialState, action) => {
  switch (action.type) {
    case STORED_PAGE_STATE:
      return { ...state, storedPageState: action.payload.storedPageState };
    case VALIDATE_UNSAVED_CHANGES:
      return { ...state, hasUnsavedChanges: action.payload.hasUnsavedChanges };  
    default:
      return state;
  }
};

export default pagestateReducer;
