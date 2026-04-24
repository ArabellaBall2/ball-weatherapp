<script setup>
import { ref } from 'vue'
import BorderLine from './BorderLine.vue'
import WeatherForecastDay from './WeatherForecastDay.vue'
import WeatherInfo from './WeatherInfo.vue'

const props = defineProps({
  place: Object,
  isFahrenheit: Boolean,
})

const emit = defineEmits(['delete-place'])

const showDetail = ref(false)

const removePlace = (placeName) => {
  emit('delete-place', placeName)
  showDetail.value = false
}

const formatTime = (localtime) => {
  const date = new Date(localtime)
  let hours = date.getHours()
  let minutes = date.getMinutes()
  if (minutes < 10) minutes = '0' + minutes
  return `${hours}:${minutes}`
}
</script>

<template>
  <div
    :class="place.current.is_day === 1 ? 'bg-day' : 'bg-night'"
    class="text-white p-10 rounded-lg shadow-lg mb-6 flex flex-col min-h-[600px]"
  >
    <div class="flex-1 flex flex-col">
      <div class="mb-4 flex justify-between items-center">
        <div class="flex items-center gap-2">
          <i class="fa-solid fa-location-dot"></i>
          <h1 class="text-3xl">{{ place.location.name }}</h1>
        </div>

        <div class="flex items-center gap-2">
          <i class="fa-solid fa-clock"></i>
          <h1 class="text-2xl">
            {{ formatTime(place.location.localtime) }}
          </h1>
        </div>
      </div>

      <div class="text-center">
        <img :src="place.current.condition.icon" alt="weather icon" width="180" class="mx-auto" />

        <h1 class="text-8xl mb-2">
          {{ isFahrenheit ? Math.round(place.current.temp_f) : Math.round(place.current.temp_c) }}°
        </h1>

        <p class="text-2xl">
          {{ place.current.condition.text }}
        </p>
      </div>

      <div class="mt-6">
        <BorderLine />

        <div v-for="(day, idx) in place.forecast.forecastday" :key="idx">
          <WeatherForecastDay :day="day" :isFahrenheit="isFahrenheit" />
        </div>
      </div>

      <Transition name="fade">
        <div v-show="showDetail" class="mt-6 bg-white/10 p-4 rounded-lg">
          <WeatherInfo
            :place="place"
            :isFahrenheit="isFahrenheit"
            @close-info="showDetail = false"
            @remove-place="removePlace(place.location.name)"
          />
        </div>
      </Transition>
    </div>

    <div class="pt-6 border-t border-white/20 flex justify-between items-center">
      <button v-if="!showDetail" @click="showDetail = true" class="hover:underline">
        More
        <i class="fa-solid fa-arrow-right text-sm"></i>
      </button>

      <button
        class="text-red-200 hover:text-red-400 whitespace-nowrap"
        @click="removePlace(place.location.name)"
      >
        Remove
      </button>
    </div>
  </div>
</template>

<style scoped>
.bg-day {
  background-image: linear-gradient(62deg, #8ec5fc 0%, #e0c3fc 100%);
}

.bg-night {
  background-image: linear-gradient(62deg, #232526 0%, #414345 100%);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
