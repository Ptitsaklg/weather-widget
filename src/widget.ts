import { defineCustomElement } from "vue";
import WeatherWidget from "./components/WeatherWidget.vue";
import 'core-js/stable';
import 'regenerator-runtime/runtime';

const WidgetElement = defineCustomElement(WeatherWidget);

if (!customElements.get("weather-widget")) {
  customElements.define("weather-widget", WidgetElement);
}