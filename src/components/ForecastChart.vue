<script setup>
import { computed, ref, watch } from 'vue'
import { Line } from 'vue-chartjs'
import {
  Chart,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js'

Chart.register(LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend)

const props = defineProps({
  forecastDays: {
    type: Array,
    default: () => [],
  },
  isFahrenheit: Boolean,
})

const chartKey = ref(0)

watch(
  () => props.forecastDays,
  () => {
    chartKey.value++
  },
  { deep: true, immediate: true },
)
const labels = computed(() =>
  props.forecastDays.map((d) => new Date(d.date).toLocaleDateString('en-US', { weekday: 'short' })),
)

const highs = computed(() =>
  props.forecastDays.map((d) => (props.isFahrenheit ? d.day.maxtemp_f : d.day.maxtemp_c)),
)

const lows = computed(() =>
  props.forecastDays.map((d) => (props.isFahrenheit ? d.day.mintemp_f : d.day.mintemp_c)),
)

const rain = computed(() => props.forecastDays.map((d) => d.day.totalprecip_mm))

const chartData = computed(() => ({
  labels: labels.value,
  datasets: [
    {
      label: 'High Temp',
      data: highs.value,
      backgroundColor: '#f59e0b',
    },
    {
      label: 'Low Temp',
      data: lows.value,
      backgroundColor: '#3b82f6',
    },
    {
      label: 'Rain (mm)',
      data: rain.value,
      backgroundColor: '#60a5fa',
    },
  ],
}))

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      labels: {
        color: '#1e293b',
      },
    },
  },
  scales: {
    x: {
      ticks: { color: '#1e293b' },
    },
    y: {
      ticks: { color: '#1e293b' },
    },
  },
}
console.log('forecastDays:', props.forecastDays)
</script>

<template>
  <div class="h-72 bg-white p-4 rounded-lg shadow">
    <Line :key="chartKey" :data="chartData" :options="options" />
  </div>
</template>
