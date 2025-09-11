<script setup>
import Table from "../components/Table.vue"
import DateBlock from "@/components/DateBlock.vue";
import Profile from "@/components/Profile.vue";
import { ref, onMounted } from "vue";
import { initData } from "@/composables/initData";

const curData = ref(null);

onMounted(async () => {
  curData.value = await initData()
})

</script>

<template>
  <div class="home-page py-[7rem] w-full flex justify-center items-center relative text-[#fff]">
    <div class="flex flex-col gap-10 justify-center items-center w-6xl">
      <div class="header flex justify-between items-center gap-20">
        <Profile :curData="curData" v-if="curData" />
        <Profile :curData="[]" v-else />
        <DateBlock />
      </div>
      <Table :curData="curData" v-if="curData" />
    </div>
    <router-link to="/customize" class="customize uppercase absolute right-10 top-10 text-green-600 bg-white transition-all hover:bg-gray-200 py-2 px-4 rounded-[30px] font-semibold">customize</router-link>
  </div>
</template>