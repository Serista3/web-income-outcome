<script setup>
import { computed } from 'vue';
const props = defineProps(
  {
    weekday: String,
  }
)

</script>

<template>
  <div class="head-week_day p-2 text-white font-medium bg-[#1447e6]">{{ props.weekday }}</div>
</template>

<style scoped>
  .head-week_day:not(:nth-child(7)) {
    border-right-width: 1px;
  }
</style>