<script setup>
import { ref, computed } from 'vue';
import TableHead from './TableHead.vue';
import TableData from './TableData.vue';
const weekDays = ref(['MON', 'TUE', 'WED', 'THUR', 'FRI', 'SAT', 'SUN'])
const timeDay = ref(["MORNING", "AFTERNOON", "DINNER"])

const props = defineProps({
  curData: Array,
})

const sumAllPrice = computed(() => {
  return props.curData.reduce((cur, data, index) => {
    return cur + (data[weekDays.value[index]].morning.price + data[weekDays.value[index]].afternoon.price + data[weekDays.value[index]].dinner.price)
  }, 0)
})

</script>

<template>
  <div class="table-income w-full grid grid-cols-7 text-center border border-gray-300 rounded-md bg-white overflow-hidden shadow-xl text-[#424242]">
    <TableHead v-for="(wd, index) in weekDays" :key="index" :weekday="wd" />
    <div v-for="(td, index) in timeDay" :key="index" class="row-data col-span-7">
      <h3 class="p-2 bg-[#424242] text-white">{{ td  }}</h3>
      <div class="all-data grid grid-cols-7">
        <TableData v-for="(data, index) in curData" :key="index" :dataItem="data[`${weekDays[index]}`]" :weekday="td.toLowerCase()"/>
      </div>
    </div>
    <div v-for="(data, index) in curData" class="sum-price p-2 text-[#424242] font-medium border-r border-t border-black" :id="`sum-price-${index}`">
      {{ data[weekDays[index]].morning.price + data[weekDays[index]].afternoon.price + data[weekDays[index]].dinner.price }} BAHT
    </div>
    <div class="sum-all-price col-span-7 p-2 bg-[#1447e6] text-white font-medium">WEEKLY TOTAL : {{ sumAllPrice }} BAHT</div>
  </div>
</template>

<style scoped>
#sum-price-6 {
  border-right: none;
}
</style>