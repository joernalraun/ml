/**
 * (c) 2023, Center for Computational Thinking and Design at Aarhus University and contributors
 * Modifications (c) 2024, Micro:bit Educational Foundation and contributors
 * Modifications (c) 2025, Calliope gGmbH
 *
 * SPDX-License-Identifier: MIT
 */

import React, { useEffect, useMemo, useRef } from "react";
import { RouterProvider, createBrowserRouter, Outlet, ScrollRestoration, useNavigate } from "react-router-dom";
import { useToast } from "@chakra-ui/react";
import { useIntl } from "react-intl";

import { MakeCodeFrameDriver } from "@microbit/makecode-embed/react";
import ErrorBoundary from "./components/ErrorBoundary";
import EditCodeDialog from "./components/EditCodeDialog";
import ErrorHandlerErrorView from "./components/ErrorHandlerErrorView";
import NotFound from "./components/NotFound";

import { useStore } from "./store";
import { ProjectProvider } from "./hooks/project-hooks";
import { PostImportDialogState } from "./model";
import { hasMakeCodeMlExtension } from "./makecode/utils";

import { createHomePageUrl, createDataSamplesPageUrl, createCodePageUrl, createImportPageUrl, createNewPageUrl, createTestingModelPageUrl, createOpenSharedProjectPageUrl } from "./urls";

import HomePage from "./pages/HomePage";
import DataSamplesPage from "./pages/DataSamplesPage";
import CodePage from "./pages/CodePage";
import NewPage from "./pages/NewPage";
import ImportPage from "./pages/ImportPage";
import TestingModelPage from "./pages/TestingModelPage";
import OpenSharedProjectPage from "./pages/OpenSharedProjectPage";

import { Providers } from "./providers";
import { TrainerView } from "./ui/TrainerView";

// ----------------------------------------------------
// Layout: enthält ProjectProvider (braucht Router-Kontext!)
// ----------------------------------------------------
const Layout = () => {
  const driverRef = useRef<MakeCodeFrameDriver>(null);
  const setPostImportDialogState = useStore((s) => s.setPostImportDialogState);
  const navigate = useNavigate();
  const toast = useToast();
  const intl = useIntl();

  useEffect(() => {
    return useStore.subscribe(
      ({ projectLoadTimestamp }, { projectLoadTimestamp: prev, getCurrentProject }) => {
        if (projectLoadTimestamp > prev) {
          navigate(createDataSamplesPageUrl());
          toast({
            position: "top",
            duration: 5000,
            title: intl.formatMessage({ id: "project-loaded" }),
            status: "info",
          });
          const project = getCurrentProject();
          if (!hasMakeCodeMlExtension(project)) {
            setPostImportDialogState(PostImportDialogState.NonCreateAiHex);
          }
        }
      }
    );
  }, [intl, navigate, setPostImportDialogState, toast]);

  return (
    <ErrorBoundary>
      <ScrollRestoration />
      <ProjectProvider driverRef={driverRef}>
        <EditCodeDialog ref={driverRef} />
        <Outlet />
      </ProjectProvider>
    </ErrorBoundary>
  );
};

// ----------------------------------------------------
// Router-Konfiguration
// ----------------------------------------------------
const createRouter = () =>
  createBrowserRouter([
    {
      id: "root",
      path: "",
      element: <Layout />,
      errorElement: <ErrorHandlerErrorView />,
      children: [
        { path: createHomePageUrl(), element: <HomePage /> },
        { path: createNewPageUrl(), element: <NewPage /> },
        { path: createImportPageUrl(), element: <ImportPage /> },
        { path: createDataSamplesPageUrl(), element: <DataSamplesPage /> },
        { path: createTestingModelPageUrl(), element: <TestingModelPage /> },
        { path: createCodePageUrl(), element: <CodePage /> },
        {
          path: createOpenSharedProjectPageUrl(),
          loader: ({ params }) => {
            if (!params.shortId || !/^_[a-zA-Z0-9]+$/.test(params.shortId)) {
              throw "Not a shared key";
            }
            return null;
          },
          element: <OpenSharedProjectPage />,
          errorElement: <NotFound />,
        },
        { path: "/trainer", element: <TrainerView /> },
        { path: "*", element: <NotFound /> },
      ],
    },
  ]);

// ----------------------------------------------------
// App-Komponente
// ----------------------------------------------------
const App = () => {
  useEffect(() => {
    const logging = console; // oder dein deployment.logging

    if (navigator.bluetooth) {
      navigator.bluetooth
        .getAvailability()
        .then((bluetoothAvailable) => {
          logging.log({ type: "boot", detail: { bluetoothAvailable } });
        })
        .catch((err) => {
          logging.error(err);
        });
    }
  }, []);

 // Entferne temporär Crowdin
/*
const scriptId = "crowdin-jipt";
if (
  document.getElementById("crowdin-jipt-config") &&
  !document.getElementById(scriptId)
) {
  const script = document.createElement("script");
  script.id = scriptId;
  script.type = "text/javascript";
  script.src = "//cdn.crowdin.com/jipt/jipt.js";
  document.head.appendChild(script);
}
*/

  const router = useMemo(createRouter, []);

  return (
    <Providers>
      <RouterProvider router={router} />
    </Providers>
  );
};

export default App;
