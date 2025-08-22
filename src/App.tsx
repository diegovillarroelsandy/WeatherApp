import React from "react";
import {
  IonApp,
  IonTabs,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonIcon,
  IonLabel,
} from "@ionic/react";
import { IonReactRouter } from "@ionic/react-router";
import { Route, Redirect } from "react-router-dom";
import { cloudOutline /* otros iconos si quieres */ } from "ionicons/icons";

import Weather from "./pages/Weather";
// Si tenías tabs por defecto, puedes conservarlos o reemplazarlos

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonTabs>
        <IonRouterOutlet>
          <Route exact path="/weather" component={Weather} />
          <Redirect exact from="/" to="/weather" />
        </IonRouterOutlet>

        <IonTabBar slot="bottom">
          <IonTabButton tab="weather" href="/weather">
            <IonIcon icon={cloudOutline} />
            <IonLabel>Clima</IonLabel>
          </IonTabButton>
        </IonTabBar>
      </IonTabs>
    </IonReactRouter>
  </IonApp>
);

export default App;
