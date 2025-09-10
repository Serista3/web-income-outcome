<script setup>
import GroupForm from '@/components/GroupForm.vue';
import { ref } from 'vue'

</script>

<template>
  <div class="customize-page py-[7rem] w-full h-screen flex flex-col justify-center items-center relative text-[#fff] bg-gradient-to-r from-green-300 to-orange-500">
    <h1 class="text-6xl uppercase text-center font-semibold mb-14">customize</h1>
    <div class="customize w-xl flex flex-col gap-4 items-center justify-center">
      <form class="customize-img flex flex-col items-center gap-4 w-full">
        <div class="customize-container-img relative max-w-[15rem]">
          <img v-if="imgFile"
          :src="imgFile" 
          alt="profile-img"
          class="rounded-[50%] max-w-[15rem] w-[15rem] h-[15rem] shadow-lg object-cover object-center"
          >
          <div v-else class="rounded-[50%] max-w-[15rem] w-[15rem] h-[15rem] shadow-lg object-cover object-center bg-white"></div>
          <div class="rounded-[50%] border-b-green-400 border-l-green-400 border-t-orange-600 border-r-orange-600 border-3 animate-[spin_2s_ease-in-out_infinite] absolute top-0 left-0 z-10 w-[100%] h-[100%]"></div>
        </div>
        <GroupForm title="Change image:" objectTive="uploadFile" type="text" placeHolder="upload file image here." />
        <GroupForm title="budget goal:" objectTive="goal" type="number" placeHolder="enter your budget goal." />
        <GroupForm title="receive:" objectTive="recive" type="number" placeHolder="enter your receive." />
      </form>
      <button type="submit" class="uppercase mt-8 px-4 py-2 font-semibold bg-green-500 text-white cursor-pointer rounded-[30px] hover:bg-green-600">save</button>
    </div>
    <router-link to="/" class="customize uppercase absolute right-10 top-10 text-green-600 bg-white transition-all hover:bg-gray-200 py-2 px-4 rounded-[30px] font-semibold">Back to home</router-link>
  </div>
</template>