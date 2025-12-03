const GEO_URL = "https://api.openweathermap.org/geo/1.0/direct";
import { OPENWEATHER_KEY as API_KEY } from "../config/openweather";

export interface Coordinates {
  name: string;
  country: string;
  lat: number;
  lon: number;
}

export async function getCoordinates(city: string): Promise<Coordinates> {
  if (!API_KEY) throw new Error("Missing OpenWeather API key");

  const url = `${GEO_URL}?q=${encodeURIComponent(city)}&limit=1&appid=${API_KEY}`;
  const response = await fetch(url);

  if (!response.ok) throw new Error("Failed to fetch geocoding");

  const json = await response.json();

  if (!json.length) throw new Error("City not found");

  const result = json[0];

  return {
    name: result.name,
    country: result.country,
    lat: result.lat,
    lon: result.lon
  };
}