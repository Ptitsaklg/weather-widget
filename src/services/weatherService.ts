const WEATHER_URL = "https://api.openweathermap.org/data/2.5/weather";
import { OPENWEATHER_KEY as API_KEY } from "../config/openweather";

export interface WeatherData {
  temp: number;
  description: string;
  icon: string;
  windSpeed: number;
  windDeg: number;
  humidity: number;
  pressure: number;
  visibility: number;
  dewPoint: number;
}

// Расчёт точки росы (формула Магнуса)
function calcDewPoint(temp: number, humidity: number): number {
  const a = 17.27;
  const b = 237.7;
  const alpha = (a * temp) / (b + temp) + Math.log(humidity / 100);
  return Math.round((b * alpha) / (a - alpha));
}

export async function getWeather(lat: number, lon: number): Promise<WeatherData> {
  if (!API_KEY) throw new Error("Missing OpenWeather API key");

  const url = `${WEATHER_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
  const response = await fetch(url);

  if (!response.ok) throw new Error("Failed to fetch weather");

  const json = await response.json();

  const temp = json.main.temp;
  const humidity = json.main.humidity;

  return {
    temp: Math.round(temp),
    description: json.weather[0].description,
    icon: json.weather[0].icon,
    windSpeed: json.wind.speed,
    windDeg: json.wind.deg,
    humidity,
    pressure: json.main.pressure,
    visibility: Math.round((json.visibility || 0) / 1000),
    dewPoint: calcDewPoint(temp, humidity)
  };
}