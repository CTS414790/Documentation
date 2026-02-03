import { NavigatorScreenParams } from "@react-navigation/native";

// Use your existing MenuStackParamList type
export type MenuStackParamList = {
  Menu: undefined;
  Rewards: undefined;
  Preferences: undefined;
  Documents: undefined;
  CustomerService: undefined;
  AppPreferences: undefined;
  Signout: undefined;
  HowItWorks: undefined;
  FAQ: undefined;

  LoanDocumentView: undefined;
  Home: undefined;
  Payment: undefined;
};

export type DashboardTabParamList = {
  Home: undefined;
  LoanSchedule: undefined;
  Payment: undefined;
  MenuStackScreen: NavigatorScreenParams<MenuStackParamList>;
};

export type AuthStackParamList = {
  LoginScreen: undefined;
  ForgetPassword: undefined;
};
export type AppStackParamList = {
  DashBoard: undefined;
  Auth: AuthStackParamList;
};

export enum tabNames {
  Home = "Home",
  LoanSchedule = "LoanSchedule",
  Payment = "Payment",
  MenuStackScreen = "MenuStackScreen",
  Menu = "Menu",
}
