import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { setupIonicReact, IonApp } from "@ionic/react";
import "@ionic/react/css/core.css";

setupIonicReact();

const container = document.getElementById("root");
const root = createRoot(container!);
root.render(
  <React.StrictMode>
    <IonApp>
      <App />
    </IonApp>
  </React.StrictMode>
);
