<script setup lang="ts">
import { ref, onMounted } from "vue";
import WeatherList from "./WeatherList.vue";
import Settings from "./Settings.vue"; 
import { getCoordinates } from "../services/geoService";
import { getWeather } from "../services/weatherService";
import { loadCities, saveCities, saveGeoAllowed } from "../services/storageService";
import { OPENWEATHER_KEY } from "../config/openweather";

interface CityWeather {
  city: string;
  country: string;
  data: any;
}

const cities = ref<CityWeather[]>([]);
const loading = ref(true);
const error = ref<string | null>(null);
const settingsOpen = ref(false);
const addCityError = ref<string | null>(null);


async function loadCity(cityName: string) {
  try {
    const coord = await getCoordinates(cityName);
    const data = await getWeather(coord.lat, coord.lon);

    cities.value.push({
      city: coord.name,
      country: coord.country,
      data
    });
  } catch (err: any) {
    error.value = err.message || "Error loading data";
  }
}

async function loadUserLocation() {
  return new Promise<string>((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      async pos => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;

        try {
          const url = `https://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${OPENWEATHER_KEY}`;
          const res = await fetch(url);
          const json = await res.json();
          resolve(json[0].name);
        } catch {
          reject("Cannot detect location");
        }
      },
      () => reject("Geolocation denied")
    );
  });
}

async function loadAllCities() {
  if (!navigator.onLine) {
    loading.value = false;
    error.value = "No internet connection";
    return;
  }

  loading.value = true;
  error.value = null;

  const saved = loadCities();

  if (saved.length > 0) {
    for (const city of saved) {
      await loadCity(city);
    }
    loading.value = false;
    return;
  }

  try {
    const userCity = await loadUserLocation();
    saveCities([userCity]);
    saveGeoAllowed(true);
    await loadCity(userCity);
  } catch (err: any) {
    saveGeoAllowed(false);
    error.value = err.message || "Unable to detect your location. Enter the city manually";
  }

  loading.value = false;
}

async function addCity(name: string) {
  if (!name.trim()) return;
  addCityError.value = null;
  try {
    const coord = await getCoordinates(name.trim());
    const data = await getWeather(coord.lat, coord.lon);
    cities.value.push({ city: coord.name, country: coord.country, data });
    saveCities(cities.value.map(c => c.city));
  } catch (err: any) {
    addCityError.value = err.message || "City not found";
  }
}

function openSettings() {
  addCityError.value = null;
  settingsOpen.value = true;
}

function removeCity(index: number) {
  cities.value.splice(index, 1);
  saveCities(cities.value.map(c => c.city));
}

function reorderCities(oldIndex: number, newIndex: number) {
  const moved = cities.value.splice(oldIndex, 1)[0];
  cities.value.splice(newIndex, 0, moved);
  saveCities(cities.value.map(c => c.city));
}

onMounted(async () => {
  await loadAllCities();
});
</script>


<template>
  <div class="weather-widget">

    <div class="widget-header">
      <h5 class="widget-title">Weather</h5>
      <button 
        class="settings-btn" 
        aria-label="Open settings"
        @click="openSettings"
      >
        <span class="icon-gear"></span>
      </button>
    </div>

    <div v-if="loading">Loading...</div>

    <WeatherList 
      v-if="!loading"
      :cities="cities"
    />

    <div v-if="error">{{ error }}</div>

    <Settings
      :cities="cities"
      :open="settingsOpen"
      :add-city-error="addCityError"
      @close="settingsOpen = false"
      @remove="removeCity"
      @add="addCity"
      @reorder="reorderCities"
    />
  </div>
</template>


<style  lang="scss">
.weather-widget {
  position: relative;
  box-sizing: border-box;
  padding: 8px 2px 8px 10px;
  margin: 2px;
  background: #ffffff;
  border-radius: 10px;
  width: 100%;
  max-width: 240px;
  max-height: 520px;
  display: flex;
  flex-direction: column;
  color: #222;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}

.widget-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.widget-title {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 600;
}

.settings-btn {
  line-height: 0;
  background: none;
  border: none;
  cursor: pointer;
  padding: 6px;
  border-radius: 6px;
  &:hover {
    background: #f4f4f4;
  }
}

.icon-gear {
  display: inline-block;
  width: 20px;
  height: 20px;
  background: url("data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23222' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10.325 4.317a1 1 0 0 1 .978-.783h1.394a1 1 0 0 1 .979.783l.262 1.18a1 1 0 0 0 .69.736 8.056 8.056 0 0 1 1.518.7 1 1 0 0 0 .856.044l1.141-.455a1 1 0 0 1 1.238.45l.697 1.208a1 1 0 0 1-.26 1.291l-.91.67a1 1 0 0 0-.328.997c.066.314.1.64.1.972s-.034.658-.1.972a1 1 0 0 0 .328.997l.91.67a1 1 0 0 1 .26 1.29l-.697 1.209a1 1 0 0 1-1.238.45l-1.14-.455a1 1 0 0 0-.856.044c-.483.25-.99.481-1.518.699a1 1 0 0 0-.69.737l-.262 1.18a1 1 0 0 1-.979.782h-1.394a1 1 0 0 1-.978-.782l-.263-1.18a1 1 0 0 0-.689-.737 8.056 8.056 0 0 1-1.519-.699 1 1 0 0 0-.855-.044l-1.141.455a1 1 0 0 1-1.238-.45l-.697-1.21a1 1 0 0 1 .26-1.29l.91-.67a1 1 0 0 0 .328-.997 6.95 6.95 0 0 1-.1-.972c0-.332.034-.658.1-.972a1 1 0 0 0-.328-.997l-.91-.67a1 1 0 0 1-.26-1.29l.697-1.209a1 1 0 0 1 1.238-.45l1.14.455a1 1 0 0 0 .856-.044 8.056 8.056 0 0 1 1.52-.699 1 1 0 0 0 .688-.736l.263-1.18Z'/%3E%3Ccircle cx='12' cy='12' r='3'/%3E%3C/svg%3E")
    no-repeat center / contain;
}
</style>