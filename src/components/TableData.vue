<script setup>
import { ref } from 'vue';

const props = defineProps({
  dataItem: Object,
  duringTime: String,
  weekday: String,
})

const emit = defineEmits(['openModalEditData'])

const isEnter = ref(false);

const showIcon = function(){
  isEnter.value = true;
}

const removeIcon = function(){
  isEnter.value = false;
}

const sendEvent = function() {
  emit('openModalEditData', {dataItem : props.dataItem, duringTime : props.duringTime, weekday : props.weekday})
}

</script>
<template>
  <div @mouseenter="showIcon" @mouseleave="removeIcon" @click="sendEvent" class="data-item p-4 cursor-pointer hover:bg-gray-200 transition-all relative">
    {{ props.dataItem[props.duringTime].title }} 
    <div>{{ props.dataItem[props.duringTime].price }} BAHT</div>
    <svg v-show="isEnter" xmlns="http://www.w3.org/2000/svg" class="w-[1.5rem] absolute top-2 right-2" fill="#1427e6" viewBox="0 0 256 256">
      <path d="M227.32,73.37,182.63,28.69a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31l83.67-83.66,3.48,13.9-36.8,36.79a8,8,0,0,0,11.31,11.32l40-40a8,8,0,0,0,2.11-7.6l-6.9-27.61L227.32,96A16,16,0,0,0,227.32,73.37ZM48,179.31,76.69,208H48Zm48,25.38L51.31,160,136,75.31,180.69,120Zm96-96L147.32,64l24-24L216,84.69Z"></path>
    </svg>
  </div>
</template>

<style scoped>

.data-item:not(:nth-child(7)) {
  border-right-width: 1px;
}
  
</style>