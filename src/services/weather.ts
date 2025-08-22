import axios from "axios";

export type WeatherData = {
  name: string;
  main: { temp: number };
  weather: { description: string; icon: string }[];
};

const BASE = "https://api.openweathermap.org/data/2.5/weather";

export async function fetchWeatherByCity(city: string): Promise<WeatherData> {
  const apiKey = import.meta.env.VITE_OPENWEATHER_KEY;
  if (!apiKey) throw new Error("Falta configurar VITE_OPENWEATHER_KEY en .env");

  try {
    const response = await axios.get(BASE, {
      params: {
        q: city,
        appid: apiKey,
        units: "metric",
        lang: "es",
      },
    });
    return response.data;
  } catch (err: any) {
    if (err.response?.status === 404) throw new Error("Ciudad no encontrada");
    if (err.response?.status === 401) throw new Error("API Key inválida");
    throw new Error("Error al consultar el clima");
  }
}
