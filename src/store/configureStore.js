/* eslint-disable prettier/prettier */
import { createStore, combineReducers } from "redux";
import tokenReducer from "./reducers/token/tokenReducer";
import loginReducer from "./reducers/login/loginReducer";
import userReducer from "./reducers/user/userReducer";
import pagestateReducer from "./reducers/home/pagestateReducer";
import homeReducer from "./reducers/home/homeReducer";
import paymentReducer from "./reducers/payment/paymentReducer";
import notificationReducer from "./reducers/notification/notificationReducer";

const appReducer = combineReducers({
  tokenReducer,
  loginReducer,
  userReducer,
  homeReducer,
  pagestateReducer,
  paymentReducer,
  notificationReducer
});

const rootReducer = (state, action) => {
  if (action.type === "USER_LOGOUT") {
    return appReducer(undefined, action);
  }
  return appReducer(state, action);
};

const configureStore = () => {
  return createStore(rootReducer);
};

export default configureStore;
