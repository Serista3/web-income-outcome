<script setup>
import dayjs from 'dayjs';
import { ref, onMounted, onUnmounted} from 'vue'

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
  <div class="date-block p-8 bg-white rounded-md w-[100%] text-blue-700 shadow-lg">
    <div class="time text-6xl mb-4">{{ dateNow }}</div>
    <div class="date"> {{ dayjs().format('DD dddd, MMMM YYYY') }} </div>
  </div>
</template>