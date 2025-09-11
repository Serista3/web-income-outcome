import { ref } from 'vue'

export const weekDays = ref(['MON', 'TUE', 'WED', 'THUR', 'FRI', 'SAT', 'SUN'])
export const timeDay = ref(["MORNING", "AFTERNOON", "DINNER"])

export const getData = function(){
  return JSON.parse(localStorage.getItem('data'))
}

export const getCustomizeData = function(){
  return JSON.parse(localStorage.getItem('customizeData'))
}