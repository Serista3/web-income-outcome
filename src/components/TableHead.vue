<script setup>
import { computed } from 'vue';
const props = defineProps(
  {
    weekday: String,
  }
)

</script>

<template>
  <div class="head-week_day p-2 not-last:mr-2 rounded-md shadow-lg text-white font-semibold bg-red-600">{{ props.weekday }}</div>
</template>

<style scoped>
</style>