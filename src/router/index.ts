import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '../stores/token'
// 1. 引入你的页面组件
import MainPage from '../pages/mainPage.vue' 

const routes = [
  {
    path: '/',
    name: 'Home',
    component: MainPage,
    redirect: '/introduce',
    children: [
        {
          path: 'history', 
          name: 'History',
          component: () => import('../pages/history.vue')
        },
        {
          path: 'introduce', 
          name: 'Introduce',
          component: () => import('../pages/introduce.vue')
        },
        {
          path: 'regulations', 
          name: 'Regulations',
          component: () => import('../pages/regulations.vue')
        }
      ] // 默认显示的组件
  },
  {
    path: '/query',
    name: 'Query',
    component: () => import('../pages/queryPage.vue')
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('../pages/aboutPage.vue')
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../pages/login.vue')
  },
  {
    path: '/managePage',
    name: 'ManagePage',
    component: () => import('../pages/managePage.vue')
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('../pages/register.vue')
  },
  {
    path:'/personnelManagement',
    name: 'PersonnelManagement',
    component: () => import('../pages/personnelManagement.vue')
  },
  {
    path: '/ladder',
    name: 'Ladder',
    component: () => import('../pages/ladderManagement.vue')
  },
  {
    path: '/contribute',
    name: 'Contribute',
    component: () => import('../pages/contributeManagement.vue')
  },
  {
    path: '/market',
    name: 'Market',
    component: () => import('../pages/market.vue')
  }

]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('Harbor');
  const Token = useUserStore();
  Token.checkToken();
  
  if (to.path !== '/login' && !token && to.path !== '/register' && to.path !== '/mainPage' && to.path !== '/introduce' && to.path !== '/history' && to.path !== '/about' && to.path !== '/query' && to.path !== '/regulations') {
    next('/login');
  } else {
    next();
  }
});

export default router