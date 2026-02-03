// useErrorScreen.tsx
import { useSelector } from "react-redux";
import { useContext } from "react";
import { NetworkContext } from "../../../containers/context/NetworkContext";
import { ImageContext } from "../../context/context";

import HomeDenied from "../HomeDenied";
import HomeEmergent from "../HomeEmergent";
import HomePending from "../HomePending";
import HomeVoided from "../HomeVoided";
import HomeWithdrawn from "../HomeWithdrawn";
import Welcome from "../../../components/Welcome";
import PaymentPaidOff from "../../../containers/Payment/PaymentPaidOff";
import { ImageBackground, StyleSheet } from "react-native";
import { useNavigationState } from "@react-navigation/native";
import { tabNames } from "../../../utils/AppTypes";

export const useErrorScreen = () => {
  const network = useContext(NetworkContext);
  const imageData = useContext(ImageContext);
  const { homeReducer } = useSelector((state: any) => state);

  const accountHeader = homeReducer.storedHomeData?.accountHeader;
  const customerStatus = accountHeader?.customerLoanStatusData;

  function useActiveTabName() {
    return useNavigationState((state) => {
      const route = state.routes[state.index];
      return route.name;
    });
  }

  const activeTab = useActiveTabName();
  const isHomeOrLoanSchedule =
    activeTab === tabNames.LoanSchedule || activeTab === tabNames.Home;

  // --- network error ---
  if (!network.isConnected) {
    return (
      <ImageBackground
        alt="connectionErrorBG"
        source={imageData.assets.connectionErrorBG}
        style={styles.noNetworkBackImage}
      />
    );
  }

  // --- loan status errors ---
  if (!customerStatus) return null;
  if (customerStatus.withDrawn)
    return (
      <>
        <Welcome />
        <HomeWithdrawn />
      </>
    );
  if (customerStatus.pending)
    return (
      <>
        <Welcome />
        <HomePending />
      </>
    );
  if (customerStatus.voided)
    return (
      <>
        <Welcome />
        <HomeVoided />
      </>
    );
  if (
    customerStatus.originalApplNo === 0 ||
    accountHeader?.loanStatusCode === "I"
  )
    return (
      <>
        <Welcome />
        <HomeDenied />
      </>
    );
  if (customerStatus.returnedDebt || customerStatus.transferredDebt)
    return (
      <>
        <Welcome />
        <HomeEmergent />
      </>
    );
  if (customerStatus.paidOff) {
    if (isHomeOrLoanSchedule) return null;
    return (
      <>
        <Welcome />
        <PaymentPaidOff />
      </>
    );
  }

  return null;
};

const styles = StyleSheet.create({
  noNetworkBackImage: {
    flex: 1,
    resizeMode: "cover",
  },
});
