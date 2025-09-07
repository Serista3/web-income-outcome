import { createApp } from 'vue'
import App from './App.vue'
import router from '../src/router/router.js'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

createApp(App).use(router).use(ElementPlus).mount('#app')
