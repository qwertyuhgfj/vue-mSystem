<template>
  <div class="header">
    <img src="https://robertsspaceindustries.com/media/0pdln11rw15mfr/heap_infobox/GFHB-Logo.png" id="logo" alt="logo">
      <ul>
        <li><router-link to="/" class="pagename">首页</router-link></li>
        <li><router-link to="/query" class="pagename">查询</router-link></li>
        <li v-if=" !store.isLoggedIn "><router-link to="/login" class="pagename">登录</router-link></li>
        <li v-if=" !store.isLoggedIn " ><router-link to="/about" class="sc-button">加入我们</router-link></li>
        <li v-else>
          <div class="dropdown">
            <div class="pagename" @click="isClick = !isClick;">
              管理<span class="arrow">▼</span>
            </div>
            <div class="pageuser">
              欢迎用户：{{ store.username || '指挥官' }}
            </div>
            <ul v-if="isClick" class="vertical-menu">
              <li @click="toProfile()">[ 个人信息 ]</li>
              <li  @click="toMarket()">[ 交易市场 ]</li>
              <li v-if="store.role === 'admin' || store.role === 'root'" @click="toPersonnelMg()">[ 人员管理 ]</li>
              <li v-if="store.role === 'admin' || store.role === 'root'" @click="toLadder()">[ 天梯胜场 ]</li>
              <li v-if="store.role === 'admin' || store.role === 'root'" @click="toContribute()">[ 贡献度管理 ]</li>
              <li class="divider"></li>
              <li @click="logout()" class="danger-option">[ 登出 ]</li>
            </ul>
          </div>
        </li>
      </ul>
  </div>
  <main>
    <router-view></router-view>
  </main>
</template>

<script setup lang="ts">
import { useCounterStore } from "../src/stores/counter";
import { ref, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router'

const router = useRouter();
const isClick = ref(false);

function toPersonnelMg(){
  isClick.value = !isClick;
  router.push('/personnelManagement');
}

function toProfile() {
  isClick.value = false;
  router.push('/managePage');
}

function toLadder() {
  isClick.value = false;
  router.push('/ladder');
}

function toContribute() {
  isClick.value = false;
  router.push('/contribute');
}

const store = useCounterStore();

function logout() {
  localStorage.removeItem('Harbor');
  store.logout();
}
function toMarket() {
  isClick.value = false;
  router.push('/market');
}


</script>
<style>
html, body {
    margin: 0;
    padding: 0;
    width: 100%;
}
  
  #app {
    width: 100%;
  }
  </style>

<style scoped>
.pagename {
  color: #dfdfdf; 
  font-size: 18px; 
  font-weight: 600; 
  padding: 6px;
  font-family: "Microsoft YaHei", sans-serif;
  
  /* 5. 去掉下划线 */
  text-decoration: none;
  display: inline-block;
  
  letter-spacing: 2px;
  text-justify: center;

  transition: all 0.3s ease;
  margin-top: 5px;
  cursor: pointer;
  background: transparent;
}

/* 鼠标悬停时的效果 */
.pagename:hover {
  color: #ffffff;
  text-shadow: 0 0 8px #00f2ff;
}

/* 欢迎用户样式 */
.pageuser {
  color: rgba(0, 242, 255, 0.9);
  font-size: 14px;
  font-weight: 500;
  font-family: 'Orbitron', "Microsoft YaHei", sans-serif;
  letter-spacing: 1px;
  padding: 6px 12px;
  margin-left: 8px;
  border-left: 1px solid rgba(0, 242, 255, 0.35);
  background: rgba(0, 242, 255, 0.06);
  border-radius: 2px;
  display: inline-block;
  margin-top: 5px;
}
.pageuser:hover {
  color: #00f2ff;
  text-shadow: 0 0 6px rgba(0, 242, 255, 0.6);
}
  ul {
  display: flex;
  list-style: none;
  gap: 20px;
  padding: 0;
}
.header {
  /* position: absolute; */
  /* top: 0px;
  left: 0px; */
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  margin: 0;
  background-color: #002529;
  height: 40px;
  min-width: 1160px;
}
#logo
{
  width: 100px;
}
.sc-button {
  display: inline-block;
  width: 261px;
  height: 46px;
  box-sizing: border-box;
  position: relative;
   /* 半透明背景 */
  color: #00f2ff;
  font-size: 20px;
  text-align: center;
  text-justify: center;
  border: none;
  text-decoration: none;
  cursor: pointer;
  /* 核心形状：平行四边形 */
  /* clip-path: polygon(100% 0, 100% 28%, 73% 100%, 0 100%, 0 70%, 27% 0); */
  transition: all 0.3s;
  background-image: url('https://cdn.robertsspaceindustries.com/static/images/iconsprite.png');
  background-position: -236px 0px;
  font-family: 'Orbitron', sans-serif;
  
}

/* 模拟外层发光边框 */

.sc-button:hover {
  text-shadow: 0 0 8px #00f2ff;
  transform: skew(-2deg); 
  background-image: url('https://cdn.robertsspaceindustries.com/static/images/iconsprite.png');
  background-position: -236px 0px;
  filter: drop-shadow(0 0 5px rgba(0, 242, 255, 0.8));
}

/* 菜单主体 */
.vertical-menu {
  position: absolute;
  top: 10%;
  right: 150px;
  z-index: 1000;
  
  /* 强制垂直排列的核心 */
  display: flex;
  flex-direction: column; 
  
  min-width: 140px;
  background: rgba(0, 30, 33, 0.95); /* 延续赛博深绿背景 */
  border: 1px solid #00f2ff;         /* 鹿港青色边框 */
  padding: 5px 0;
  box-shadow: 0 0 15px rgba(0, 242, 255, 0.3);
  backdrop-filter: blur(10px);
}

/* 每一个垂直选项 */
.vertical-menu li {
  padding: 12px 15px;
  color: #00f2ff;
  font-family: 'Orbitron', sans-serif; 
  font-size: 13px;
  cursor: pointer;
  white-space: nowrap; 
  transition: all 0.2s;
}

.vertical-menu li:hover {
  background: rgba(0, 242, 255, 0.2);
  padding-left: 20px; 
}

/* 危险操作（封锁）样式 */
.danger-option {
  color: #ff4444 !important;
}

/* 分隔线 */
.divider {
  height: 1px;
  background: rgba(0, 242, 255, 0.2);
  margin: 5px 0;
  padding: 0 !important;
}
</style>
