<script setup>
import GroupForm from '@/components/GroupForm.vue';
import AvatarBorder from '@/components/AvatarBorder.vue';
import { ref } from 'vue'
import { useRouter } from 'vue-router';

const router = useRouter();
const curCustomData = ref(null)

const getCustomizeData = function(){
  curCustomData.value = JSON.parse(localStorage.getItem('customizeData'))
}

getCustomizeData()

const myname = ref(curCustomData.value.myname ? curCustomData.value.myname : '');
const urlImg = ref(curCustomData.value.urlImg ? curCustomData.value.urlImg : '');
const budgetGoal = ref(curCustomData.value.budgetGoal ? curCustomData.value.budgetGoal : 1);
const receive = ref(curCustomData.value.receive ? curCustomData.value.receive : 0);

const saveCustomizeData = function(){
  const customData = { 'myname': myname.value, 'urlImg': urlImg.value, 'budgetGoal': String(budgetGoal.value), 'receive': String(receive.value) }
  localStorage.setItem('customizeData', JSON.stringify(customData))
  router.push('/')
}

</script>

<template>
  <div class="customize-page py-[7rem] w-full flex flex-col justify-center items-center relative text-[#fff] bg-gradient-to-r from-green-300 to-orange-500">
    <h1 class="text-6xl uppercase text-center font-semibold mb-14">customize</h1>
    <div class="customize w-xl flex flex-col gap-4 items-center justify-center">
      <form class="customize-img flex flex-col items-center gap-4 w-full">
        <div class="customize-container-img relative max-w-[15rem]">
          <img v-if="curCustomData.urlImg || urlImg"
            :src="urlImg ? urlImg : curCustomData.urlImg"
            alt="profile-img"
            class="rounded-[50%] max-w-[15rem] w-[15rem] h-[15rem] shadow-lg object-cover object-center"
          >
          <div v-else class="rounded-[50%] max-w-[15rem] w-[15rem] h-[15rem] shadow-lg object-cover object-center bg-white"></div>
          <AvatarBorder />
        </div>
        <GroupForm @sendEvent="payload => myname = payload" title="Name:" objectTive="yourName" type="text" placeHolder="enter your name." :curCustomData="curCustomData.myname" />
        <GroupForm @sendEvent="payload => urlImg = payload" title="Change image:" objectTive="uploadFile" type="text" placeHolder="upload file image here." :curCustomData="curCustomData.urlImg" />
        <GroupForm @sendEvent="payload => budgetGoal = Number(payload)" title="budget goal:" objectTive="goal" type="number" placeHolder="enter your budget goal." :min="Number(1)" :curCustomData="curCustomData.budgetGoal" />
        <GroupForm @sendEvent="payload => receive = Number(payload)" title="receive:" objectTive="recive" type="number" placeHolder="enter your receive." :min="Number(0)" :curCustomData="curCustomData.receive" />
      </form>
      <button type="submit" @click="saveCustomizeData" class="uppercase mt-8 px-4 py-2 font-semibold bg-green-500 text-white cursor-pointer rounded-[30px] hover:bg-green-600">save</button>
    </div>
    <router-link to="/" class="customize uppercase absolute right-10 top-10 text-green-600 bg-white transition-all hover:bg-gray-200 py-2 px-4 rounded-[30px] font-semibold">Back to home</router-link>
  </div>
</template>