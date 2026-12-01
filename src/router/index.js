import { createRouter, createWebHistory } from 'vue-router'
import MissionaryList from '../views/MissionaryList.vue' 
import AddDonation from '../views/AddDonation.vue'
import AboutView from '@/views/AboutView.vue'
import AddMissionary from '@/views/AddMissionary.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: MissionaryList
    },
    {
        path: '/add-donation',
        name: 'add-donation',
        component: AddDonation
    }, 
    {
        path: '/about',
        name: 'about',
        component: AboutView
    },
    {
        path: '/add-missionary',
        name: 'add-missionary',
        component: AddMissionary
    }
  ]
})

export default router