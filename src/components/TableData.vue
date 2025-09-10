<script setup>
import { ref } from 'vue';

const props = defineProps({
  dataItem: Object,
  duringTime: String,
  weekday: String,
})

const emit = defineEmits(['openModalEditData'])
const isEnter = ref(false);

const sendEvent = function() {
  emit('openModalEditData', { dataItem : props.dataItem, duringTime : props.duringTime, weekday : props.weekday })
}

</script>
<template>
  <div class="data-cell flex flex-col justify-center not-last:mr-2 rounded-md shadow-lg cursor-pointer bg-white hover:bg-gray-200 transition-all relative" @mouseenter="isEnter = true" @mouseleave="isEnter = false" @click="sendEvent" >
    <div v-for="data in props.dataItem[props.duringTime]" class="data-item py-[.7rem] px-[.5rem]">
      <div>{{ data.title ? data.title : '' }} </div>
      <div class="text-white font-semibold text-[14px] py-1 px-2 mt-1 rounded-md inline-block" :class="{'bg-green-500': data.price}">{{ data.price ? `${data.price} BAHT` : ''}} </div>
      <svg v-show="isEnter" xmlns="http://www.w3.org/2000/svg" class="w-[1.5rem] absolute top-2 right-2" fill="oklch(64.6% 0.222 41.116)" viewBox="0 0 256 256">
        <path d="M227.32,73.37,182.63,28.69a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31l83.67-83.66,3.48,13.9-36.8,36.79a8,8,0,0,0,11.31,11.32l40-40a8,8,0,0,0,2.11-7.6l-6.9-27.61L227.32,96A16,16,0,0,0,227.32,73.37ZM48,179.31,76.69,208H48Zm48,25.38L51.31,160,136,75.31,180.69,120Zm96-96L147.32,64l24-24L216,84.69Z"></path>
      </svg>
    </div>
  </div>
</template>

<style scoped></style>