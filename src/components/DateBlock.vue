<script setup>
import dayjs from 'dayjs';
import { ref, onMounted, onUnmounted } from 'vue'

const dateNow = ref(dayjs().format('HH:mm:ss A'))
let interval = null;

onMounted(() => {
  interval = setInterval(() => {
    dateNow.value = dayjs().format('HH:mm:ss A');
  }, 1000);
});

onUnmounted(() => {
  clearInterval(interval);
});

</script>

<template>
  <div class="date-block p-8 bg-white rounded-md w-[100%] shadow-lg">
    <div class="time text-6xl mb-4 bg-linear-to-r from-green-400 to-orange-600 bg-clip-text text-transparent">{{ dateNow }}</div>
    <div class="date bg-linear-to-r from-green-400 to-orange-600 bg-clip-text text-transparent"> {{ dayjs().format('DD dddd, MMMM YYYY') }} </div>
  </div>
</template>