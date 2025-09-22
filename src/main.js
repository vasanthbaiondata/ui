import { createApp } from 'vue'
import App from './App.vue'
import router from './router'           // <-- import router
import './assets/style.css'

// 🔥 Theme setup before app starts
const savedTheme = localStorage.getItem('theme')
const initialTheme = savedTheme || 'dark' // default to dark if nothing saved
document.documentElement.setAttribute('data-theme', initialTheme)

const app = createApp(App)

app.use(router)                        // <-- add router to app

app.mount('#app')
