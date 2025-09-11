<script setup>
import AvatarBorder from './AvatarBorder.vue';
import { weekDays, getCustomizeData, initProfileData } from '@/composables/initData';
import { sumAllPrice } from '@/composables/calCulateData';
import { ref } from 'vue';

const profileData = ref(getCustomizeData() ?? initProfileData)
const props = defineProps({
  curData: Array,
})

</script>

<template>
  <div class="profile flex items-center gap-8">
    <div class="profile-container-img relative">
      <img 
      :src="profileData?.urlImg" 
      alt="profile-img"
      class="rounded-[50%] max-w-[240px] w-[240px] h-[240px] shadow-lg object-cover object-center"
      >
      <AvatarBorder />
    </div>
    
    <div class="profile-detail">
      <h2 class="profile-user text-4xl mb-4">{{ profileData?.myname }}</h2>
      <ul class="profile-list flex flex-col gap-2">
        <li class="uppercase font-semibold">budget&nbsp;goal&nbsp;:&nbsp;<span class="font-normal">{{ profileData?.budgetGoal }}&nbsp;BAHT</span></li>
        <li class="uppercase font-semibold">receive&nbsp;:&nbsp;<span class="font-normal">{{ profileData?.receive }}&nbsp;BAHT</span></li>
        <li class="uppercase font-semibold">remaining&nbsp;:&nbsp;<span class="font-normal">{{ profileData?.receive - sumAllPrice(props.curData, weekDays)}}&nbsp;BAHT</span></li>
      </ul>
    </div>
  </div>
</template>