<script setup>
import SearchInput from './components/SearchInput.vue'
import WeatherCard from './components/WeatherCard.vue'
import { ref } from 'vue'

const places = ref([])
const isFahrenheit = ref(true)

const addPlace = (data) => {
  places.value.push(data)
}

const deletePlace = (name) => {
  if (confirm('Are you sure you want to delete this location?')) {
    places.value = places.value.filter((p) => p.location.name !== name)
  }
}

const toggleUnit = () => {
  isFahrenheit.value = !isFahrenheit.value
}
</script>

<template>
  <main class="p-4">
    <div class="text-center mb-6 text-lg font-semibold">
      {{
        new Date().toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      }}
    </div>

    <div class="text-center mb-4">
      <button @click="toggleUnit" class="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow">
        Switch to °{{ isFahrenheit ? 'C' : 'F' }}
      </button>
    </div>

    <SearchInput @place-data="addPlace" />
    <SavedLocations :places="places" @select-place="addPlace" @delete-place="deletePlace" />

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
      <WeatherCard
        v-for="(place, idx) in places"
        :key="idx"
        :place="place"
        :isFahrenheit="isFahrenheit"
        @delete-place="deletePlace"
      />
    </div>
  </main>
</template>

<style scoped>
main {
  max-width: 1200px;
  margin: 0 auto;
}
</style>
