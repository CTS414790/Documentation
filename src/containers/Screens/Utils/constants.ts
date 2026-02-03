import { MenuItem } from "./types";

export const menuItems: MenuItem[] = [
  {
    id: "Rewards",
    titleKey: "myRewards",
    imageKey: "rewardsMenu",
    hasArrow: true,
  },
  {
    id: "Preferences",
    titleKey: "myPref",
    imageKey: "prefMenu",
    hasArrow: true,
  },
  {
    id: "Documents",
    titleKey: "myDocs",
    imageKey: "documentMenu",
    hasArrow: true,
    hasDivider: true,
  },
  {
    id: "CustomerService",
    titleKey: "CustomerService",
    imageKey: "customerServiceMenu",
    hasArrow: true,
  },
  {
    id: "AppPreferences",
    titleKey: "appPref",
    imageKey: "appPref",
    hasArrow: true,
    hasDivider: true,
  },
  {
    id: "Signout",
    titleKey: "logout",
    imageKey: "logout",
    hasDivider: true,
    isAction: true,
  },
  {
    id: "HowItWorks",
    titleKey: "Howitworks",
    imageKey: "howItWorksMenu",
    hasArrow: true,
  },
  { id: "FAQ", titleKey: "FAQ", imageKey: "FAQMenu", hasArrow: true },
];
