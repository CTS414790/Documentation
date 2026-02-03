import { StackNavigationProp } from "@react-navigation/stack";
import { RouteProp } from "@react-navigation/native";
import {
  AuthStackParamList,
  DashboardTabParamList,
  MenuStackParamList,
} from "../../../utils/AppTypes";

export type MenuRouteProp = RouteProp<MenuStackParamList, "Menu">;
export type MenuNavigationProp = StackNavigationProp<MenuStackParamList>;
export type AuthNavigationProp = StackNavigationProp<AuthStackParamList>;

export interface MenuProps {
  route: MenuRouteProp;
}

export type MenuItem = {
  id: keyof MenuStackParamList;
  titleKey: string;
  imageKey: string;
  hasDivider?: boolean;
  hasArrow?: boolean;
  isAction?: boolean;
};

export type BiometryType = "FaceID" | "TouchID" | "Fingerprint" | "";

export type MessageCategory =
  | "New Application"
  | "Loan Status"
  | "My Account"
  | "Collections"
  | "Other Issue";

export type MenuStackScreenProps = {
  navigation: StackNavigationProp<MenuStackParamList>;
  route: RouteProp<DashboardTabParamList, "MenuStackScreen">;
};

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  date: string;
  status?: "read" | "unread";
}

export interface NotificationViewProps {
  visible: boolean;
  handelNotification: (visible: boolean) => void;
  img: any;
  deleteIcon: any;
  pushData: NotificationItem[];
  dotsIcon: any;
  whiteDotsIcon: any;
}
