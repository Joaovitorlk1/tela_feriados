import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import './assets/style.css'
import Toast from 'vue-toastification'
import 'vue-toastification/dist/index.css'
import { createApp } from 'vue'
import App from './App.vue'
import { router } from './routes'
const app = createApp(App)
app.use(Toast, {
    position: "top-right",
    timeout: 5000,
    maxToasts: 5,
})
app.use(router)
app.mount('#app')