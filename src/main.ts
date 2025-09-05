import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import naive from 'naive-ui'
import App from './App.vue'
import './style.css'

// Import components for routing
import Home from './components/Home.vue'
import About from './components/About.vue'
import Poems from './components/Poems.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/about', component: About },
  { path: '/poems', component: Poems },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

const app = createApp(App)
app.use(router)
app.use(naive)
app.mount('#app')
