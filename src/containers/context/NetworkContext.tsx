import NetInfo from "@react-native-community/netinfo";
import React, { FC, useEffect, useState, ReactNode } from "react";

interface NetworkState {
  isConnected: boolean;
}

export const NetworkContext = React.createContext<NetworkState>({
  isConnected: true,
});

interface NetworkProviderProps {
  children: ReactNode;
}

export const NetworkProvider: FC<NetworkProviderProps> = ({ children }) => {
  const [networkState, setNetworkState] = useState<NetworkState>({
    isConnected: true,
  });

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setNetworkState({ isConnected: state.isConnected ?? false });
    });

    return () => {
      unsubscribe();
    };
  }, []);

  return (
    <NetworkContext.Provider value={networkState}>
      {children}
    </NetworkContext.Provider>
  );
};
