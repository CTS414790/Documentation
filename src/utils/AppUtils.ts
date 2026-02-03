import { useTheme } from "native-base";
import { getBundleId } from "react-native-device-info";
import {
  fastFundBundleId,
  helpFulBundleId,
  levelUpBundleId,
  maxlendBundleId,
} from "./constant";

export const useAppTheme = () => {
  const theme = useTheme();
  return {
    colorTheme: theme.colors.colorTheme,
    fontBrand: theme.fonts.fontBrand,
  };
};

const bundleId = getBundleId();
export const IS_MAX_LEND = bundleId === maxlendBundleId;
export const IS_FAST_FUND = bundleId === fastFundBundleId;
export const IS_HELP_FULL = bundleId === helpFulBundleId;
export const IS_LEVEL_UP = bundleId === levelUpBundleId;
