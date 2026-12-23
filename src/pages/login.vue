<template>
<div class="login-container">
    <div class="login-card">
      <div class="logo-area">
        <img src="https://robertsspaceindustries.com/media/0pdln11rw15mfr/heap_infobox/GFHB-Logo.png" alt="GIRAFFE HARBOR" class="login-logo">
        <h2>身份验证 / AUTHENTICATION</h2>
      </div>
      <form class="login-form">
        <div class="input-group">
          <label>公民 ID / CITIZEN ID</label>
          <input type="text" v-model="username" placeholder="输入您的 ID..." required>
        </div>
        <div class="input-group">
          <label>访问秘钥 / ACCESS KEY</label>
          <input type="password" v-model="key" placeholder="输入密码..." required>
        </div>
        <div class="actions">
          <button type="submit" class="btn-login" @click.prevent="login">确认进入 / CONFIRM</button>
          <div class="secondary-links">
            <span>找回秘钥</span>
            <router-link to="/register" class="secondary-links">注册</router-link>
          </div>
        </div>
      </form>
      <div class="corner-top"></div>
      <div class="corner-bottom"></div>
    </div>
</div>
</template>
<script lang="ts" setup>
import { ref } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'
import { useCounterStore } from '../stores/counter'

const userStore = useCounterStore()
const router = useRouter();
    let username = ref('');
    let key = ref('');
    interface User {
      username: string;
      password: string;
    }
    async function login() {
      console.log(username.value, key.value);
      const User: User = {
        username: username.value,
        password: key.value
      };
      if (User.username!="" && User.password!="") {
        await axios.post(`${import.meta.env.VITE_GAME_USER_QUERY_API}/userlogin`,User).then(async res=>{
          console.log(res.data);
           if(res.data.code=="200"){
            console.log("登录成功！");
            const token = res.data.data;
            localStorage.setItem('Harbor', token);
            console.log(token)
            userStore.setUsername(username.value);
            userStore.loginSuccess();
            userStore.setRole(res.data.role)
            userStore.setId(res.data.id)
            if(res.data.role=="admin"||res.data.role == "root"){
              router.push('/personnelManagement')
              .then(() => {console.log("路由跳转动作已完成");
              }).catch((err) => {console.error("路由跳转发生故障:", err);});
            }else{
              router.push('/')
            }
               
            
          }else{
            console.log("登录失败！");
          }

      })
    }
  }


</script>
<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at center, #0a1f25 0%, #050b0d 100%);
  font-family: 'Inter', sans-serif;
  min-width: 1200px;
}

/* 登录卡片：半透明背景 + 青色边框 */
.login-card {
  position: relative;
  width: 400px;
  padding: 40px;
  background: rgba(10, 31, 37, 0.85);
  border: 1px solid rgba(0, 255, 255, 0.2);
  box-shadow: 0 0 30px rgba(0, 0, 0, 0.5), inset 0 0 15px rgba(0, 255, 255, 0.05);
  /* 制作斜切角效果 */

}

.logo-area {
  text-align: center;
  margin-bottom: 30px;
}

.logo-area h2 {
  color: #00ffff;
  font-size: 14px;
  letter-spacing: 2px;
  text-shadow: 0 0 10px rgba(0, 255, 255, 0.5);
  margin-top: 10px;
}

/* 输入框组 */
.input-group {
  margin-bottom: 25px;
}

.input-group label {
  display: block;
  color: rgba(0, 255, 255, 0.7);
  font-size: 11px;
  margin-bottom: 8px;
}

.input-group input {
  width: 100%;
  background: rgba(0, 0, 0, 0.3);
  border: none;
  border-bottom: 2px solid rgba(0, 255, 255, 0.3);
  padding: 10px 5px;
  color: #fff;
  outline: none;
  transition: all 0.3s;
}

.input-group input:focus {
  border-bottom-color: #00ffff;
  box-shadow: 0 5px 10px -5px rgba(0, 255, 255, 0.4);
}

/* 按钮样式：复刻“加入我们”按钮 */
.btn-login {
  width: 100%;
  padding: 12px;
  background: linear-gradient(135deg, #005f73 0%, #008fa3 100%);
  color: #fff;
  border: none;
  cursor: pointer;
  font-weight: bold;
  letter-spacing: 1px;
  clip-path: polygon(5% 0, 100% 0, 95% 100%, 0 100%);
  transition: transform 0.2s, box-shadow 0.2s;
}
 
.btn-login:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 20px rgba(0, 255, 255, 0.4);
  background: linear-gradient(135deg, #008fa3 0%, #00ffff 100%);
}

.secondary-links {
  margin-top: 20px;
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: rgba(0, 255, 255, 0.5);
}

.secondary-links span {
  cursor: pointer;
}

.secondary-links span:hover {
  color: #00ffff;
}

/* 装饰装饰角落 */
.corner-top {
  position: absolute;
  top: 0; left: 0;
  width: 20px; height: 20px;
  border-top: 2px solid #00ffff;
  border-left: 2px solid #00ffff;
}
</style>