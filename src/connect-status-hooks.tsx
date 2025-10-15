import React, { createContext, useContext, useState, ReactNode } from "react";

// 1️⃣ Status-Typ definieren
export enum ConnectionStatus {
  Disconnected = "Disconnected",
  Connecting = "Connecting",
  Connected = "Connected",
}

// 2️⃣ Kontext erstellen
interface ConnectStatusContextType {
  status: ConnectionStatus;
  setStatus: (status: ConnectionStatus) => void;
}

const ConnectStatusContext = createContext<ConnectStatusContextType | undefined>(
  undefined
);

// 3️⃣ Provider-Komponente
export const ConnectStatusProvider = ({ children }: { children: ReactNode }) => {
  const [status, setStatus] = useState<ConnectionStatus>(ConnectionStatus.Disconnected);

  return (
    <ConnectStatusContext.Provider value={{ status, setStatus }}>
      {children}
    </ConnectStatusContext.Provider>
  );
};

// 4️⃣ Hook: Status auslesen
export const useConnectStatus = (): ConnectionStatus => {
  const context = useContext(ConnectStatusContext);
  if (!context) {
    throw new Error("useConnectStatus must be used within a ConnectStatusProvider");
  }
  return context.status;
};

// 5️⃣ Hook: Status ändern
export const useConnectStatusUpdater = (): ((status: ConnectionStatus) => void) => {
  const context = useContext(ConnectStatusContext);
  if (!context) {
    throw new Error("useConnectStatusUpdater must be used within a ConnectStatusProvider");
  }
  return context.setStatus;
};
