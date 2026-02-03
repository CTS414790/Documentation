/* eslint-disable prettier/prettier */
import React, { useEffect, useState, FC } from "react";
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
  Theme as NavigationTheme,
} from "@react-navigation/native";
import axios from "axios";
import { extendTheme, NativeBaseProvider, ITheme } from "native-base";
import { LogBox, Text, useColorScheme } from "react-native";
import { getBundleId } from "react-native-device-info";
import appFlavors from "../app.json";

import assetListingFastFund from "./assets/images/fastFund";
import assetListingLevelUp from "./assets/images/levelUp";
import assetListingMaxlend from "./assets/images/mxLend";
import assetListingHelpFul from "./assets/images/helpFul";

import Loader from "./components/Loader";
import { ImageContext } from "./containers/context/context";
import { NetworkProvider } from "./containers/context/NetworkContext";
import AppNavigation from "./containers/Navigation/Navigation";

import LevelUpColors from "./theme/LevelUpColors";
import LevelUpFonts from "./theme/LevelUpFonts";
import FastFundColors from "./theme/FastFundColors";
import HelpFulColors from "./theme/HelpFulColors";
import HelpFulFonts from "./theme/HelpFulFonts";
import FastFundFonts from "./theme/FastFundFonts";
import MaxLendColors from "./theme/MaxLendColors";
import MaxLendFonts from "./theme/MaxLendFonts";

import "./translations";
import { IS_FAST_FUND, IS_LEVEL_UP, IS_MAX_LEND } from "./utils/AppUtils";

LogBox.ignoreAllLogs();

// Type definitions for app flavor configuration
interface AppFlavorConfig {
  bundleIds: string[];
  featureSet?: Record<string, unknown>;
  allowedAgencies?: string[];
  assetKey?: string;
}

// Define the shape of appFlavors.apps
interface AppFlavors {
  apps: Record<string, AppFlavorConfig>;
}

const App: FC = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const scheme = useColorScheme();
  const bundleIds = getBundleId();

  // Infer app configuration based on bundle ID
  const [name, config] = (Object.entries((appFlavors as AppFlavors).apps).find(
    ([_name, app]) => app.bundleIds.includes(bundleIds)
  ) as [string, AppFlavorConfig]) || [
    "levelUp",
    (appFlavors as AppFlavors).apps["levelUp"],
  ];

  /** Axios request/response interceptors */
  axios.interceptors.request.use(
    (request) => {
      setLoading(true);
      return request;
    },
    (error) => {
      setLoading(false);
      return Promise.reject(error);
    }
  );

  axios.interceptors.response.use(
    (response) => {
      setLoading(false);
      return response;
    },
    (error) => {
      setLoading(false);
      return Promise.reject(error);
    }
  );

  /** NativeBase theme extension with dynamic brand and color sets */
  const theme: ITheme = extendTheme({
    ...DefaultTheme,
    colors: {
      colorTheme: IS_MAX_LEND
        ? { ...MaxLendColors, background: MaxLendColors }
        : IS_LEVEL_UP
        ? { ...LevelUpColors }
        : IS_FAST_FUND
        ? { ...FastFundColors }
        : { ...HelpFulColors },
    },
    fonts: {
      fontBrand: IS_MAX_LEND
        ? { ...MaxLendFonts }
        : IS_LEVEL_UP
        ? { ...LevelUpFonts }
        : IS_FAST_FUND
        ? { ...FastFundFonts }
        : { ...HelpFulFonts },
    },
  });

  useEffect(() => {
    // Prevent iOS text scaling
    const TextRef = Text as any;
    TextRef.defaultProps = TextRef.defaultProps || {};
    TextRef.defaultProps.allowFontScaling = false;
  }, []);

  // const rootedDevice = () => {
  //   RNRestart.Restart();
  // };

  return (
    <NetworkProvider>
      <ImageContext.Provider
        value={
          IS_MAX_LEND
            ? {
                featureSet: config.featureSet,
                allowedAgencies: config.allowedAgencies,
                assets: assetListingMaxlend[config.assetKey || name],
                name,
              }
            : IS_LEVEL_UP
            ? {
                featureSet: config.featureSet,
                allowedAgencies: config.allowedAgencies,
                assets: assetListingLevelUp[config.assetKey || name],
                name,
              }
            : IS_FAST_FUND
            ? {
                featureSet: config.featureSet,
                allowedAgencies: config.allowedAgencies,
                assets: assetListingFastFund[config.assetKey || name],
                name,
              }
            : {
                featureSet: config.featureSet,
                allowedAgencies: config.allowedAgencies,
                assets: assetListingHelpFul[config.assetKey || name],
                name,
              }
        }
      >
        <NavigationContainer
          theme={
            (scheme === "dark" ? DarkTheme : DefaultTheme) as NavigationTheme
          }
        >
          <NativeBaseProvider theme={theme}>
            <Loader loading={loading} />
            <AppNavigation />
          </NativeBaseProvider>
        </NavigationContainer>
      </ImageContext.Provider>
    </NetworkProvider>
  );
};

export default App;
