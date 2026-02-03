/* eslint-disable prettier/prettier */
import {
    NOTIFICATION_BADGE_DATA,NOTIFICATION_DATA,NOTIFICATION_UI_SHOW
} from '../../actions/notification/types.js';

  export const initialState = {
    notificationUIShow: false,
    pushData: [],
     badgeData: 0
  };

  const notificationReducer = (state = initialState, action) => {
      switch (action.type) {
            case NOTIFICATION_DATA:
                return {...state, pushData: action.payload.pushData};
            case NOTIFICATION_BADGE_DATA:
                return {...state, badgeData: action.payload.badgeData}; 
            case NOTIFICATION_UI_SHOW:
                return {...state, notificationUIShow: action.payload.notificationUIShow};     
        default:
            return state;
      }
  };


  export default notificationReducer;