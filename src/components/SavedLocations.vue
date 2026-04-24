<script setup>
const props = defineProps({
  places: Array,
})

const emit = defineEmits(['select-place', 'delete-place'])
</script>

<template>
  <div class="bg-white p-4 rounded-lg shadow mt-4">
    <h2 class="font-bold mb-2">Saved Locations</h2>

    <div v-if="!places.length" class="text-gray-500">No saved locations yet</div>

    <ul>
      <li
        v-for="(place, idx) in places"
        :key="idx"
        class="flex justify-between items-center p-2 border-b"
      >
        <button class="text-left hover:text-indigo-600" @click="emit('select-place', place)">
          {{ place.location.name }}
        </button>

        <button
          class="text-red-500 hover:text-red-700"
          @click="emit('delete-place', place.location.name)"
        >
          ✕
        </button>
      </li>
    </ul>
  </div>
</template>
