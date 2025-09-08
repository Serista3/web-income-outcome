<script setup>
import { computed } from 'vue';
const props = defineProps(
  {
    weekday: String,
  }
)

</script>

<template>
  <div class="head-week_day p-2 not-last:mr-2 rounded-md shadow-lg text-white font-medium bg-[#1447e6]">{{ props.weekday }}</div>
</template>

<style scoped>
</style>