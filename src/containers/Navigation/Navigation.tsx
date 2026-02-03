import { createStackNavigator } from "@react-navigation/stack";
import React from "react";
import { useSelector } from "react-redux";
import ForgetPassword from "../../containers/Login/ForgetPassword";
import LoginScreen from "../../containers/Login/LoginScreen";
import DashBoard from "../Navigation/DashBoard";
import { AppStackParamList, AuthStackParamList } from "../../utils/AppTypes";

const Stack = createStackNavigator<AppStackParamList>();
const AuthStack = createStackNavigator<AuthStackParamList>();

// ***** App Navigation Flow ***** //
export const AppNavigation: React.FC = () => {
  const { tokenReducer, loginReducer } = useSelector((state: any) => state);
  const isAuthenticated =
    tokenReducer.token !== null &&
    tokenReducer.token !== undefined &&
    loginReducer.loginUserDetails.firstName !== "";

  return (
    <Stack.Navigator>
      {isAuthenticated ? (
        <Stack.Screen
          name="DashBoard"
          component={DashBoard}
          options={{ headerShown: false }}
        />
      ) : (
        <Stack.Screen
          name="Auth"
          component={Auth}
          options={{ headerShown: false }}
        />
      )}
    </Stack.Navigator>
  );
};

// ***** Auth Navigation Flow ***** //
const Auth: React.FC = () => {
  return (
    <AuthStack.Navigator initialRouteName="LoginScreen">
      <AuthStack.Screen
        name="LoginScreen"
        component={LoginScreen}
        options={{ headerShown: false }}
      />
      <AuthStack.Screen
        name="ForgetPassword"
        component={ForgetPassword}
        options={{ headerShown: false }}
      />
    </AuthStack.Navigator>
  );
};

export default AppNavigation;
