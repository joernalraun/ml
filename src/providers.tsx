import React from "react";
import { ChakraProvider } from "@chakra-ui/react";
import { createRadioBridgeConnection, createWebBluetoothConnection, createWebUSBConnection } from "@microbit/microbit-connection";

import { LoggingProvider } from "./logging/logging-hooks";
import { deployment, useDeployment } from "./deployment";

import { ConnectProvider } from "./connect-actions-hooks";
import { ConnectStatusProvider } from "./connect-status-hooks";
import { ConnectionStageProvider } from "./connection-stage-hooks";
import { BufferedDataProvider } from "./buffered-data-hooks";
import TranslationProvider from "./messages/TranslationProvider";

import { MockWebUSBConnection } from "./device/mockUsb";
import { MockWebBluetoothConnection } from "./device/mockBluetooth";
import { MockRadioBridgeConnection } from "./device/mockRadioBridge";

const logging = deployment.logging;

const isMockDeviceMode = () =>
  Boolean(document.cookie.split("; ").find((row) => row.startsWith("mockDevice=")));

const usb = isMockDeviceMode()
  ? new MockWebUSBConnection()
  : createWebUSBConnection({ logging });

const bluetooth = isMockDeviceMode()
  ? new MockWebBluetoothConnection()
  : createWebBluetoothConnection({ logging });

const radioBridge = isMockDeviceMode()
  ? new MockRadioBridgeConnection(usb)
  : createRadioBridgeConnection(usb, { logging });

export const Providers = ({ children }: { children?: React.ReactNode }) => {
  const deploymentCtx = useDeployment();
  const { ConsentProvider } = deploymentCtx.compliance;

  return (
    <React.StrictMode>
      <ChakraProvider theme={deploymentCtx.chakraTheme}>
        <LoggingProvider value={logging}>
          <ConsentProvider>
            <TranslationProvider>
              <ConnectStatusProvider>
                <ConnectProvider {...{ usb, bluetooth, radioBridge }}>
                  <BufferedDataProvider>
                    <ConnectionStageProvider>{children}</ConnectionStageProvider>
                  </BufferedDataProvider>
                </ConnectProvider>
              </ConnectStatusProvider>
            </TranslationProvider>
          </ConsentProvider>
        </LoggingProvider>
      </ChakraProvider>
    </React.StrictMode>
  );
};
