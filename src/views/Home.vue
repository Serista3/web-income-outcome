<script setup>
import Table from "../components/Table.vue"
import DateBlock from "@/components/DateBlock.vue";
import Profile from "@/components/Profile.vue";
import { ref } from "vue";

const curData = ref(null);

const getItemFromLocal = function(){
  curData.value = JSON.parse(localStorage.getItem('data'))
}

getItemFromLocal()

</script>

<template>
  <div class="home-page h-screen w-full relative text-[#fff] bg-gradient-to-r from-blue-700 to-blue-400">
    <div class="container absolute top-1/2 left-1/2 -translate-1/2 flex flex-col gap-10 justify-center items-center w-6xl">
      <div class="header flex justify-between items-center w-full gap-20">
        <Profile />
        <DateBlock />
      </div>
      <Table :curData="curData" />
    </div>
  </div>
</template>