<script setup>
defineProps({
  day: Object,
  isFahrenheit: Boolean,
})
</script>

<template>
  <div class="mb-2 flex items-center justify-between">
    <table class="w-full">
      <tr>
        <td class="w-1/3">
          {{
            new Date(day.date).toLocaleDateString('en-us', {
              weekday: 'long',
            })
          }}
        </td>

        <td class="w-1/3">
          <img :src="day.day.condition.icon" alt="icon" width="30" class="mx-auto" />
        </td>

        <td class="w-1/3 text-right">
          {{ isFahrenheit ? Math.round(day.day.maxtemp_f) : Math.round(day.day.maxtemp_c) }}
          /
          {{ isFahrenheit ? Math.round(day.day.mintemp_f) : Math.round(day.day.mintemp_c) }}
        </td>
      </tr>
    </table>
  </div>
</template>
