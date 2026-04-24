<script setup>
import ForecastChart from './ForecastChart.vue'

const props = defineProps({
  place: Object,
  isFahrenheit: Boolean,
})
</script>

<template>
  <div class="space-y-6">
    <table class="w-full text-center bg-white rounded-lg">
      <tr>
        <th>Day</th>
        <th>Condition</th>
        <th>High</th>
        <th>Low</th>
      </tr>

      <tr v-for="day in place.forecast.forecastday" :key="day.date">
        <td>{{ new Date(day.date).toLocaleDateString('en-US', { weekday: 'long' }) }}</td>
        <td>{{ day.day.condition.text }}</td>
        <td>{{ Math.round(day.day.maxtemp_f) }}°</td>
        <td>{{ Math.round(day.day.mintemp_f) }}°</td>
      </tr>
    </table>
    <ForecastChart :forecastDays="place.forecast.forecastday" :isFahrenheit="isFahrenheit" />
  </div>
</template>
