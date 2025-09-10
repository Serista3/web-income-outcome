<script setup>
import AvatarBorder from './AvatarBorder.vue';
import { weekDays } from '@/composables/initData';
import { ref, computed } from 'vue';

const profileData = ref(null)
const getProfileData = function(){
  profileData.value = JSON.parse(localStorage.getItem('customizeData'));
}

getProfileData()

const props = defineProps({
  curData: Array,
})

const sumAllPrice = computed(() => {
  const allDuringTime = props.curData.map((d, index) => d[weekDays.value[index]])
  return allDuringTime.reduce((p, t) => p + calDailyExpensese(t.morning) + calDailyExpensese(t.afternoon) + calDailyExpensese(t.dinner), 0);
})

const calDailyExpensese = data => data.reduce((p, d) => p + d.price, 0) 

</script>

<template>
  <div class="profile flex items-center gap-8">
    <div class="profile-container-img relative">
      <img 
      :src="profileData.urlImg" 
      alt="profile-img"
      class="rounded-[50%] max-w-[240px] w-[240px] h-[240px] shadow-lg object-cover object-center"
      >
      <AvatarBorder />
    </div>
    
    <div class="profile-detail">
      <h2 class="profile-user text-4xl mb-4">{{ profileData.myname }}</h2>
      <ul class="profile-list flex flex-col gap-2">
        <li class="uppercase font-semibold">budget&nbsp;goal&nbsp;:&nbsp;<span class="font-normal">{{ profileData.budgetGoal }}&nbsp;BAHT</span></li>
        <li class="uppercase font-semibold">receive&nbsp;:&nbsp;<span class="font-normal">{{ profileData.receive }}&nbsp;BAHT</span></li>
        <li class="uppercase font-semibold">remaining&nbsp;:&nbsp;<span class="font-normal">{{ profileData.receive - sumAllPrice }}&nbsp;BAHT</span></li>
      </ul>
    </div>
  </div>
</template>