import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonInput,
  IonButton,
  IonText,
  IonItem,
  IonLabel,
} from "@ionic/react";
import { useState } from "react";
import { fetchWeatherByCity, WeatherData } from "../services/weather";

export default function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    setError("");
    setWeather(null);

    if (!city) {
      setError("Ingresa una ciudad");
      return;
    }

    try {
      const data = await fetchWeatherByCity(city);
      setWeather(data);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Clima</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonItem>
          <IonLabel position="stacked">Ciudad</IonLabel>
          <IonInput
            value={city}
            placeholder="Ingresa el nombre de una ciudad"
            onIonChange={(e) => setCity(e.detail.value!)}
          />
        </IonItem>

        <IonButton
          expand="block"
          onClick={fetchWeather}
          style={{ marginTop: 16 }}
        >
          Buscar
        </IonButton>

        {error && (
          <IonText color="danger" style={{ display: "block", marginTop: 8 }}>
            {error}
          </IonText>
        )}

        {weather && (
          <div style={{ marginTop: 16 }}>
            <h2>{weather.name}</h2>
            <p>Temperatura: {weather.main.temp}°C</p>
            <p>Clima: {weather.weather[0].description}</p>
          </div>
        )}
      </IonContent>
    </IonPage>
  );
}
