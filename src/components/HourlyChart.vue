<script setup>
import { onMounted, watch, ref } from 'vue'
import {
  Chart,
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
} from 'chart.js'

Chart.register(
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
)

const props = defineProps({
  hourlyData: Object,
})

const chartCanvas = ref(null)
let chartInstance = null

const createChart = () => {
  if (!props.hourlyData) return

  const ctx = chartCanvas.value.getContext('2d')

  if (chartInstance) {
    chartInstance.destroy()
  }

  chartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels: props.hourlyData.labels,
      datasets: [
        {
          label: 'Temperature (°F)',
          data: props.hourlyData.temps,
          borderColor: 'rgb(59, 130, 246)',
          tension: 0.3,
        },
        {
          label: 'Rainfall (in)',
          data: props.hourlyData.rain,
          borderColor: 'rgb(34, 197, 94)',
          tension: 0.3,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'top',
        },
      },
      scales: {
        y: {
          beginAtZero: true,
        },
      },
    },
  })
}

onMounted(() => {
  createChart()
})

watch(
  () => props.hourlyData,
  () => {
    createChart()
  },
  { deep: true },
)
</script>

<template>
  <div class="bg-white p-4 rounded-lg shadow-lg">
    <canvas ref="chartCanvas"></canvas>
  </div>
</template>
