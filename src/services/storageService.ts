const CITIES_KEY = "weather-widget-cities";

export function loadCities(): string[] {
  const raw = localStorage.getItem(CITIES_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveCities(cities: string[]) {
  localStorage.setItem(CITIES_KEY, JSON.stringify(cities));
}


const GEO_KEY = "weather-widget-geolocation";

export function saveGeoAllowed(value: boolean) {
  localStorage.setItem(GEO_KEY, value ? "1" : "0");
}

export function loadGeoAllowed(): boolean {
  return localStorage.getItem(GEO_KEY) === "1";
}