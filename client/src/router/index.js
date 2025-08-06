import { createRouter, createWebHistory } from 'vue-router';

const routes = [
  { path: '/', component: () => import('../views/LoginView.vue')  },
  { path: '/login', component: () => import('../views/LoginView.vue') },
  { path: '/home', 
    component: () => import('../views/home.vue'),
    meta: { requiresAuth: true },
  },
  { path: '/xxx', 
    component: () => import('../views/xxx.vue'),
    meta: { requiresAuth: true }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  if (to.meta.requiresAuth && !token) {
    next('/')
  } else {
    next()
  }
})

export default router;