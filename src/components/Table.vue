<script setup>
import { ref } from 'vue';
import TableHead from './TableHead.vue';
import TableData from './TableData.vue';
const weekDays = ref(['MON', 'TUE', 'WED', 'THUR', 'FRI', 'SAT', 'SUN'])
const timeDay = ref(["MORNING", "AFTERNOON", "DINNER"])

</script>

<template>
  <div class="table-income w-full grid grid-cols-7 text-center border border-gray-300 rounded-md bg-white overflow-hidden shadow-xl text-[#424242]">
    <TableHead v-for="(wd, index) in weekDays" :key="index" :weekday="wd" />
    <div v-for="(td, index) in timeDay" :key="index" class="row-data col-span-7">
      <h3 class="p-2 bg-[#424242] text-white">{{ td  }}</h3>
      <div class="all-data grid grid-cols-7">
        <TableData v-for="(wd, index) in weekDays" :key="index" titleMenu="Chicken rice" :price="50" />
      </div>
    </div>
    <div class="sum-price">200 บาท</div>
    <div class="sum-price">200 บาท</div>
    <div class="sum-price">200 บาท</div>
    <div class="sum-price">200 บาท</div>
    <div class="sum-price">200 บาท</div>
    <div class="sum-price">200 บาท</div>
    <div class="sum-price">200 บาท</div>
    <div class="sum-all-price">1400 บาท</div>
  </div>
</template>