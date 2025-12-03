<script setup lang="ts">
import { defineProps } from "vue";

interface WeatherData {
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

interface CityWeather {
  city: string;
  country: string;
  data: WeatherData;
}

defineProps<{
  cities: CityWeather[];
}>();
</script>


<template>
  <div class="weather-list">
    <div
      v-for="item in cities"
      :key="item.city"
      class="weather-item"
    >
      <div class="weather-item__city">{{ item.city }}, {{ item.country }}</div>

      <div class="weather-item__main">
        <img
          class="weather-icon"
          :src="`https://openweathermap.org/img/wn/${item.data.icon}@2x.png`"
        />
        <div class="weather-temp">{{ item.data.temp }}°C</div>
      </div>

      <div class="weather-description">{{ item.data.description }}</div>

      <div class="weather-row">
        <div class="weather-row__item">
          <span class="icon-wind"></span>
          <span>{{ item.data.windSpeed }} m/s</span>
        </div>

        <div class="weather-row__item">
          <span class="icon-pressure"></span>
          <span>{{ item.data.pressure }} hPa</span>
        </div>
      </div>

      <div class="weather-row">
        <div class="weather-row__item">
          Humidity: <strong>{{ item.data.humidity }}%</strong>
        </div>

        <div class="weather-row__item">
          Dew point: <strong>{{ item.data.dewPoint }}°C</strong>
        </div>
      </div>

      <div class="weather-row">
        <div class="weather-row__item">
          Visibility: <strong>{{ item.data.visibility }} km</strong>
        </div>
      </div>
    </div>
  </div>
</template>


<style  lang="scss">
.weather-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: calc(520px - 70px);
  overflow-y: auto;

  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    display: none;
  }
}

.weather-item {
  padding: 12px 0;
  border-top: 1px solid #e5e5e5;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.weather-item:first-child {
  border-top: none;
}

.weather-item__city {
  font-size: 1rem;
  font-weight: 600;
}

.weather-item__main {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.weather-icon {
  width: 60px;
  height: 60px;
}

.weather-temp {
  font-size: 1.8rem;
  font-weight: bold;
}

.weather-description {
  font-size: 0.9rem;
  color: #555;
  margin-bottom: 3px;
  margin-right: 2px;
}

.weather-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
  color: #444;
}

.weather-row__item {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 110px;
}

.icon-wind,
.icon-pressure {
  width: 16px;
  height: 16px;
  display: inline-block;
}

.icon-wind {
  background: url("data:image/svg+xml,%3Csvg fill='black' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M4 12h14a2 2 0 1 0-2-2h-2a4 4 0 1 1 4 4H4v-2Zm0-4h8a1 1 0 1 0-1-1H9a3 3 0 1 1 3 3H4V8Zm0 8h12a1 1 0 1 1-1 1h-2a3 3 0 1 0 3-3H4v2Z'/%3E%3C/svg%3E")
    no-repeat center / contain;
}

.icon-pressure {
  background: url("data:image/svg+xml,%3Csvg fill='black' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M12 2a9 9 0 1 0 9 9 9.01 9.01 0 0 0-9-9Zm1 13h-2V7h2Zm-1-9a7 7 0 1 1-7 7 7.01 7.01 0 0 1 7-7Z'/%3E%3C/svg%3E")
    no-repeat center / contain;
}
</style>