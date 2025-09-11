import { ref } from 'vue'
import axios from 'axios'

export const initData = async function() {
  try {
    const res = await axios.get('/initData.json')
    return getData() ?? res.data;
  } catch(err) {
    console.warn(err.message)
  }
}

export const initProfileData = {'myname': 'user', 'urlImg': 'https://cdn-icons-png.flaticon.com/512/8792/8792047.png', 'budgetGoal': 1, 'receive': 0}
export const weekDays = ['MON', 'TUE', 'WED', 'THUR', 'FRI', 'SAT', 'SUN']
export const timeDay = ["MORNING", "AFTERNOON", "DINNER"]

export const getData = function(){
  try {
    return JSON.parse(localStorage.getItem('data'))
  } catch(err) {
    console.warn(err.message)
  }
}

export const getCustomizeData = function(){
  try {
    return JSON.parse(localStorage.getItem('customizeData'))
  } catch(err) {
    console.warn(err.message)
  }
}