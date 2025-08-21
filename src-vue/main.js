import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './style.css'

import PodcastSearch from './components/PodcastSearch.vue'
import EpisodeSelect from './components/EpisodeSelect.vue'
import SnipDefine from './components/SnipDefine.vue'
import SnipList from './components/SnipList.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: PodcastSearch },
    { path: '/episodes/:collectionId', component: EpisodeSelect },
    { path: '/snipdefine/:trackId', component: SnipDefine },
    { path: '/snips', component: SnipList }
  ]
})

const app = createApp(App)
app.use(router)
app.mount('#app')