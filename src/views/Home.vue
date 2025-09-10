<script setup>
import Table from "../components/Table.vue"
import DateBlock from "@/components/DateBlock.vue";
import Profile from "@/components/Profile.vue";
import { ref } from "vue";

const curData = ref([]);
const initData = [null, null, null, null, null, null, null]

const getItemFromLocal = function(){
  curData.value = JSON.parse(localStorage.getItem('data'))
}

getItemFromLocal()

</script>

<template>
  <div class="home-page py-[7rem] w-full flex justify-center items-center relative text-[#fff] bg-gradient-to-r from-green-300 to-orange-500">
    <div class="flex flex-col gap-10 justify-center items-center w-6xl">
      <div class="header flex justify-between items-center gap-20">
        <Profile :curData="curData ? curData : initData" />
        <DateBlock />
      </div>
      <Table :curData="curData ? curData : initData"  />
    </div>
    <router-link to="/customize" class="customize uppercase absolute right-10 top-10 text-green-600 bg-white transition-all hover:bg-gray-200 py-2 px-4 rounded-[30px] font-semibold">customize</router-link>
  </div>
</template>