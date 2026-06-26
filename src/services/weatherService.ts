import axios from "axios";
import { UTEC_LOCATION } from "../data/limaPlaces";

export type WeatherSummary = {
  temperature: number;
  windSpeed: number;
  label: string;
};

export const weatherService = {
  async getUtecWeather(): Promise<WeatherSummary | null> {
    try {
      const { data } = await axios.get("https://api.open-meteo.com/v1/forecast", {
        params: {
          latitude: UTEC_LOCATION.latitude,
          longitude: UTEC_LOCATION.longitude,
          current: "temperature_2m,wind_speed_10m",
          timezone: "America/Lima"
        },
        timeout: 8000
      });
      return {
        temperature: data.current.temperature_2m,
        windSpeed: data.current.wind_speed_10m,
        label: "Clima cerca de UTEC Barranco"
      };
    } catch {
      return null;
    }
  }
};
