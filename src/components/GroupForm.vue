<script setup>
import { ref } from 'vue';

const inputValue = ref('')
const props = defineProps({
  title: String,
  objectTive: String,
  type: String,
  placeHolder: String,
})


</script>

<template>
  <div class="customize-form-group mt-4 w-full flex flex-col gap-3">
    <label :for="props.objectTive" class="uppercase">{{ props.title }}</label>
    <input class="p-2 bg-white text-green-600 rounded-md shadow-md focus:outline-0 focus:border-green-700 border-2 border-white" :type="props.type" :name="props.objectTive" :id="props.objectTive" v-model="inputValue" :placeholder="props.placeHolder">
  </div>
</template>