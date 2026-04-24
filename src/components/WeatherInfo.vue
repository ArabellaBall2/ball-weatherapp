<script setup>
import ForecastChart from './ForecastChart.vue'

const props = defineProps({
  place: Object,
  isFahrenheit: Boolean,
})

defineEmits(['close-info', 'remove-place'])
</script>

<template>
  <div class="bg-white/80 backdrop-blur-sm text-slate-900 rounded-lg p-6 mt-4">
    <div class="flex justify-end mb-6">
      <button @click="$emit('close-info')" class="p-1">
        <i class="fa-solid fa-xmark text-xl"></i>
      </button>
    </div>

    <div class="grid grid-cols-3 gap-6 mb-10 text-center">
      <div>
        <i class="fa-solid fa-wind text-2xl"></i>
        <p class="font-bold">{{ place.current.wind_kph }} km/h</p>
        <p>Wind</p>
      </div>

      <div>
        <i class="fa-solid fa-droplet text-2xl"></i>
        <p class="font-bold">{{ place.current.humidity }}%</p>
        <p>Humidity</p>
      </div>

      <div>
        <i class="fa-solid fa-umbrella text-2xl"></i>
        <p class="font-bold">{{ place.current.precip_mm }} mm</p>
        <p>Precipitation</p>
      </div>

      <div>
        <i class="fa-solid fa-fan text-2xl"></i>
        <p class="font-bold">{{ place.current.wind_dir }}</p>
        <p>Direction</p>
      </div>

      <div>
        <i class="fa-solid fa-temperature-half text-2xl"></i>
        <p class="font-bold">
          {{
            isFahrenheit
              ? Math.round(place.current.feelslike_f)
              : Math.round(place.current.feelslike_c)
          }}°
        </p>
        <p>Feels Like</p>
      </div>

      <div>
        <i class="fa-solid fa-sun text-2xl"></i>
        <p class="font-bold">{{ place.current.uv }}</p>
        <p>UV Index</p>
      </div>
    </div>

    <div class="mt-6">
      <ForecastChart
        v-if="place.forecast?.forecastday?.length"
        :forecastDays="place.forecast.forecastday"
        :isFahrenheit="isFahrenheit"
      />
    </div>

    <div class="flex justify-between items-center mt-6 text-sm text-gray-600">
      <p>Last update: {{ place.current.last_updated }}</p>
    </div>
  </div>
</template>
