/* eslint-disable prettier/prettier */
import DeviceInfo from "react-native-device-info";
import appFlavors from "../../../app.json";
import assetListing from "../../assets/images/mxLend";

export function fetchConfig() {
  const bundleIds = DeviceInfo.getBundleId();
  const [name, config] = Object.entries(appFlavors.apps).find(([_name, app]) =>
    app.bundleIds.includes(bundleIds)
  ) || ["maxLendApp", appFlavors.apps["maxLendApp"]];

  const imageContext = ({ children }) => (
    <Provider
      value={{
        featureSet: config.featureSet,
        allowedAgencies: config.allowedAgencies,
        assets: assetListing[config.assetKey || name],
        name,
      }}
    >
      {children}
    </Provider>
  );
  return { imageContext };
}
