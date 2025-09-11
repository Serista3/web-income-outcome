import { ref } from 'vue'
import axios from 'axios'

export const initData = async function() {
  try {
    const res = await axios.get('../../initData.json')
    return getData() ?? res.data;
  } catch(err) {
    console.warn(err.message)
  }
}

export const initProfileData = {'myname': 'user', 'urlImg': 'https://cdn-icons-png.flaticon.com/512/8792/8792047.png', 'budgetGoal': 1, 'receive': 0}
export const weekDays = ref(['MON', 'TUE', 'WED', 'THUR', 'FRI', 'SAT', 'SUN'])
export const timeDay = ref(["MORNING", "AFTERNOON", "DINNER"])

export const getData = function(){
  return JSON.parse(localStorage.getItem('data'))
}

export const getCustomizeData = function(){
  return JSON.parse(localStorage.getItem('customizeData'))
}