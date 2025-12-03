<script setup lang="ts">
import { ref, defineProps, defineEmits, nextTick, watch } from "vue";
import Sortable from "sortablejs";

interface CityWeather {
  city: string;
  country: string;
  data: any;
}

const props = defineProps<{
  cities: CityWeather[];
  open: boolean;
  addCityError: string | null;
}>();

const emit = defineEmits<{
  (e: "close"): void;
  (e: "remove", index: number): void;
  (e: "add", name: string): void;
  (e: "reorder", oldIndex: number, newIndex: number): void;
}>();

const newCityInput = ref("");
const sortableList = ref<HTMLElement | null>(null);

function addCity() {
  if (!newCityInput.value.trim()) return;

  emit("add", newCityInput.value.trim())
  newCityInput.value = "";
}

function removeCity(index: number) {
  emit("remove", index);
}

function initSortable() {
  if (!sortableList.value) return;

  Sortable.create(sortableList.value, {
    animation: 150,
    handle: ".burger",
    onEnd(evt) {
      emit("reorder", evt.oldIndex!, evt.newIndex!);
    }
  });
}

watch(
  () => props.open,
  async val => {
    if (val) {
      await nextTick();
      initSortable();
    }
  }
);
</script>


<template>
  <div class="settings-overlay" v-if="open">
    <div class="settings-header">
      <span class="settings-word">Settings</span>
      <button class="close-btn" @click="emit('close')">
        <span class="icon-close"></span>
      </button>
    </div>

    <div class="settings-content">
      <div v-if="cities.length === 0" class="empty-hint">
        No cities added yet
      </div>

      <div ref="sortableList" class="settings-list">
        <div
          class="settings-item"
          v-for="(item, index) in cities"
          :key="item.city"
        >
          <div class="left">
            <span class="burger"></span>
            <span class="city-name">
              {{ item.city }}, {{ item.country }}
            </span>
          </div>
          <span class="trash" @click="removeCity(index)"></span>
        </div>
      </div>
    </div>

    <div class="add-location-section">
      <div class="add-location-word">Add Location:</div>
      <div class="add-row-wrapper">
        <div v-if="props.addCityError" class="error-message">
          {{ props.addCityError }}
        </div>
        <div class="add-row">
          <input
            v-model="newCityInput"
            placeholder="Enter city"
            @keyup.enter="addCity"
          />
          <button class="add-btn" @click="addCity">
            <span class="icon-add"></span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>


<style lang="scss">
.settings-overlay {
  position: absolute;
  inset: 0;
  background: white;
  padding: 12px;
  border-radius: 10px;
  z-index: 999;
  display: flex;
  flex-direction: column;
  max-height: 100%;
}

.settings-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
  flex-shrink: 0;
}

.settings-word {
  font-weight: 600;
}

.close-btn {
  background: none;
  border: none;
  padding: 6px;
  cursor: pointer;
  border-radius: 6px;
  &:hover {
    background: #f4f4f4;
  }
}

.icon-close {
  width: 20px;
  height: 20px;
  display: inline-block;
  background: url("data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23222' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' xmlns='http://www.w3.org/2000/svg'%3E%3Cline x1='6' y1='6' x2='18' y2='18'/%3E%3Cline x1='6' y1='18' x2='18' y2='6'/%3E%3C/svg%3E")
    no-repeat center / contain;
}

.settings-content {
  flex: 1;
  overflow: hidden;
  margin-bottom: 16px;
}

.settings-list {
  overflow-y: auto;
  height: 100%;
  padding-right: 4px;

  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    display: none;
  }

  &:empty {
    display: none;
  }
}

.empty-hint {
  color: #888;
  font-style: italic;
  padding: 10px 0;
}

.settings-item {
  background: #f5f5f5;
  padding: 10px;
  border-radius: 6px;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;

  .left {
    display: flex;
    align-items: center;
    gap: 10px;
  }
}

.burger {
  width: 18px;
  height: 18px;
  cursor: grab;
  background: url("data:image/svg+xml,%3Csvg width='24' height='24' stroke='%23222' stroke-width='2' stroke-linecap='round' xmlns='http://www.w3.org/2000/svg'%3E%3Cline x1='4' y1='7' x2='20' y2='7'/%3E%3Cline x1='4' y1='12' x2='20' y2='12'/%3E%3Cline x1='4' y1='17' x2='20' y2='17'/%3E%3C/svg%3E")
    no-repeat center / contain;
}

.trash {
  width: 18px;
  height: 18px;
  cursor: pointer;
  background: url("data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' stroke='%23cc0000' stroke-width='2' fill='none' stroke-linecap='round' stroke-linejoin='round' xmlns='http://www.w3.org/2000/svg'%3E%3Cpolyline points='3 6 5 6 21 6'/%3E%3Cpath d='M19 6l-1 14H6L5 6'/%3E%3Cpath d='M9 6V4h6v2'/%3E%3Cline x1='10' y1='11' x2='10' y2='17'/%3E%3Cline x1='14' y1='11' x2='14' y2='17'/%3E%3C/svg%3E")
    no-repeat center / contain;
}

.add-location-section {
  flex-shrink: 0;
}

.add-location-word {
  font-weight: 600;
}

.add-row-wrapper {
  position: relative;
  margin-top: 8px;
}

.error-message {
  position: absolute;
  top: -24px;
  left: 0;
  color: #e53935;
  font-size: 14px;
  font-weight: 500;
  background: #fff;
  padding: 2px 6px;
  border-radius: 4px;
  z-index: 1000;
  white-space: nowrap;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}

.add-row {
  display: flex;
  gap: 4px;
  margin-top: 5px;
}

.add-row input {
  flex: 1;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 6px;
  &:focus {
    border-color: #008cff;
    outline: none;
  }
}

.add-btn {
  background: none;
  border: none;
  padding: 6px 8px;
  cursor: pointer;
  border-radius: 6px;
  &:hover {
    background: #f4f4f4;
  }
}

.icon-add {
  width: 20px;
  height: 20px;
  display: inline-block;
  background: url("data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23222' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' xmlns='http://www.w3.org/2000/svg'%3E%3Cline x1='12' y1='5' x2='12' y2='19'/%3E%3Cline x1='5' y1='12' x2='19' y2='12'/%3E%3C/svg%3E")
    no-repeat center / contain;
}
</style>