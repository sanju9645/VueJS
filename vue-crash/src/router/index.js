import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import JobViews from '../views/JobViews.vue'
import NotFoundView from '../views/NotFoundView.vue'
import JobView from '../views/JobView.vue'
import AddJobView from '../views/AddJobView.vue'
import EditJobView from '../views/EditJobView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: HomeView, name: 'home' },
    { path: '/jobs', component: JobViews, name: 'jobs' },
    { path: '/jobs/:id', component: JobView, name: 'job' },
    { path: '/jobs/add', component: AddJobView, name: 'add-job' },
    { path: '/jobs/edit/:id', component: EditJobView, name: 'edit-job' },
    { path: '/:catchAll(.*)*', component: NotFoundView, name: 'not-found' },
  ]
})

export default router