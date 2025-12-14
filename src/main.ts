// import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import "@/styles/index.scss"
import "@/assets/main.css"

import { library, config } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { fas } from '@fortawesome/free-solid-svg-icons'

import ZInco from '@/components/Icon/Icon.vue'

const app = createApp(App)
library.add(fas)
app.component('font-awesome-icon', FontAwesomeIcon)

app.component("Z-Icon", ZInco);
app.use(createPinia())
app.use(router)

app.mount('#app')
