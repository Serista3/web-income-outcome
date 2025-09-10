<script setup>
import { ref, computed, toRaw } from 'vue';
import TableHead from './TableHead.vue';
import TableData from './TableData.vue';
import { PhTrash } from "@phosphor-icons/vue";

const weekDays = ref(['MON', 'TUE', 'WED', 'THUR', 'FRI', 'SAT', 'SUN'])
const timeDay = ref(["MORNING", "AFTERNOON", "DINNER"])

const props = defineProps({
  curData: Array,
})

const currentData = ref(props.curData);
const centerDialogVisible = ref(false);
const reCurData = ref(null);
const modalEditData = ref([]);
const addData = ref([]);

const sumAllPrice = computed(() => {
  const allDuringTime = currentData.value.map((d, index) => d[weekDays.value[index]])
  return allDuringTime.reduce((p, t) => p + calDailyExpensese(t.morning) + calDailyExpensese(t.afternoon) + calDailyExpensese(t.dinner), 0);
})

const calDailyExpensese = data => data.reduce((p, d) => p + d.price, 0) 

const showEditData = function(payload){
  centerDialogVisible.value = true
  reCurData.value = structuredClone({dataItem : toRaw(payload.dataItem), duringTime : payload.duringTime, weekday : payload.weekday});
  modalEditData.value = structuredClone(toRaw(payload.dataItem[payload.duringTime]));
  addData.value = []
}

const closeEditData = function(){
  centerDialogVisible.value = false
}

const processEditData = function(){
  currentData.value.map((c, index) => {
    if(weekDays.value[index] === reCurData.value.weekday) {
      if(addData.value) modalEditData.value.push(...addData.value)
      c[weekDays.value[index]][reCurData.value.duringTime] = modalEditData.value
      return c;
    }else return c;
  })

  localStorage.setItem('data', JSON.stringify(currentData.value))
  centerDialogVisible.value = false
}

const processDeleteData = function(num){
  modalEditData.value.splice(num, 1)
}

const processDeleteNewData = function(num){
  addData.value.splice(num, 1)
}

</script>

<template>
  <div class="table-income w-full grid grid-cols-7 text-center rounded-md text-[#424242]">
    <TableHead v-for="(wd, index) in weekDays" :key="index" :weekday="wd" />
    <div v-for="(td, index) in timeDay" :key="index" class="row-data col-span-7">
      <h3 class="p-2 bg-gray-700 text-white font-semibold my-2 rounded-md shadow-lg">{{ td  }}</h3>
      <div class="all-data grid grid-cols-7">
        <TableData @openModalEditData="showEditData" v-for="(data, index) in currentData" :key="index" :dataItem="data[`${weekDays[index]}`]" :duringTime="td.toLowerCase()" :weekday="weekDays[index]" />
      </div>
    </div>
    <div v-for="(data, index) in currentData" class="sum-price shadow-lg not-last:border-r-0 p-2 text-gray-700  bg-white font-semibold my-2 rounded-md not-last:mr-2" :id="`sum-price-${index}`">
      {{ calDailyExpensese(data[weekDays[index]].morning) + calDailyExpensese(data[weekDays[index]].afternoon) + calDailyExpensese(data[weekDays[index]].dinner) }} BAHT
    </div>
    <div class="sum-all-price col-span-7 rounded-md p-2 bg-red-600 shadow-lg text-white font-semibold">WEEKLY TOTAL : {{ sumAllPrice }} BAHT</div>
    <el-dialog
        v-model="centerDialogVisible"
        title="แก้ไขรายละเอียด"
        width="500"
        align-center
      >
      <div v-for="(m, index) in modalEditData" class="edit__data flex flex-col gap-4 items-center mb-6">
        <div class="edit__data-group flex gap-2 items-center">
          <div>หัวข้อ</div>
          <el-input v-model="m.title" style="width: 240px" placeholder="ใส่หัวข้อ" />
        </div>
        <div class="edit__data-group flex gap-2 items-centers">
          <div>ราคา</div>
          <el-input-number v-model="m.price" :min="0" :max="10000" />
          <PhTrash v-if="index >= 1" :size="32" class="text-[#e10505] cursor-pointer" @click="processDeleteData(index)" />
        </div>
      </div>
      <div v-for="(newdata, index) in addData" class="add__data flex flex-col gap-4 items-center mb-6">
        <div class="edit__data-group flex gap-2 items-center">
          <div>หัวข้อ</div>
          <el-input v-model="newdata.title" style="width: 240px" placeholder="ใส่หัวข้อ" />
        </div>
        <div class="edit__data-group flex gap-2 items-centers">
          <div>ราคา</div>
          <el-input-number v-model="newdata.price" :min="0" :max="10000" />
          <PhTrash :size="32" class="text-[#e10505] cursor-pointer" @click="processDeleteNewData(index)" />
        </div>
      </div>
      <el-button type="primary" @click="addData.push({title: '', price: 0})">เพิ่มรายการ</el-button>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="closeEditData">Cancel</el-button>
          <el-button type="primary" @click="processEditData">
            Confirm
          </el-button>
        </div>
      </template>
      </el-dialog>
  </div>
</template>

<style scoped>

.head-week_day:nth-child(7), #sum-price-6 {
  margin-right: 0;
}

.el-button--primary {
  --el-button-bg-color: oklch(72.3% 0.219 149.579) !important;
  --el-button-border-color: oklch(72.3% 0.219 149.579) !important;
  --el-button-active-color: oklch(65.3% 0.219 149.579) !important;
  --el-button-hover-bg-color: oklch(65.3% 0.219 149.579) !important;
}

</style>