import { createStackNavigator } from "@react-navigation/stack";
import { FC } from "react";
import { MenuStackParamList } from "utils/AppTypes";

import Menu from "../Screens/Menu";
import Preferences from "../Screens/Preferences";
import Rewards from "../Screens/Rewards";
import LoanDocumentView from "../Screens/LoanDocumentView";
import AppPreferences from "../Screens/AppPreferences";
import CustomerService from "../Screens/CustomerService";
import Documents from "../Screens/Documents";
import FAQ from "../Screens/FAQ";
import HowItWorks from "../Screens/HowItWorks";
import { MenuStackScreenProps } from "containers/Screens/Utils/types";
import { IS_FAST_FUND, IS_HELP_FULL } from "../../utils/AppUtils";

const MenuStack = createStackNavigator<MenuStackParamList>();
const MenuStackScreen: FC<MenuStackScreenProps> = () => {
  return (
    <MenuStack.Navigator initialRouteName="Menu">
      <MenuStack.Screen
        name="Menu"
        component={Menu}
        options={{ headerShown: false }}
      />
      <MenuStack.Screen
        name="Documents"
        component={Documents}
        options={{ headerShown: false }}
      />
      <MenuStack.Screen
        name="CustomerService"
        component={CustomerService}
        options={{ headerShown: false }}
      />
      <MenuStack.Screen
        name="Rewards"
        component={Rewards}
        options={{ headerShown: false }}
      />
      <MenuStack.Screen
        name="HowItWorks"
        component={HowItWorks}
        options={{ headerShown: false }}
      />
      <MenuStack.Screen
        name="AppPreferences"
        component={AppPreferences}
        options={{ headerShown: false }}
      />
      <MenuStack.Screen
        name="FAQ"
        component={FAQ}
        options={{ headerShown: false }}
      />
      <MenuStack.Screen
        name="Preferences"
        component={Preferences}
        options={{ headerShown: false }}
      />
      <MenuStack.Screen
        name="LoanDocumentView"
        component={LoanDocumentView}
        options={{
          title: "",
          headerStyle: {
            backgroundColor: IS_FAST_FUND
              ? "#1F4F5E"
              : IS_HELP_FULL
              ? "#004262"
              : "#000",
          },
          headerTintColor: IS_FAST_FUND ? "#fff" : "#fff",
        }}
      />
    </MenuStack.Navigator>
  );
};

export default MenuStackScreen;
