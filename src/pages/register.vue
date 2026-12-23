<template>
    <div class="register-container">
      <div class="bgd"></div> <div class="register-box">
        <h2 class="title">// 欢迎来到Giraffe Harbor //</h2>
        
        <form @submit.prevent="handleRegister">
          <div class="input-group">
            <label>用户名 <span class="required">*</span></label>
            <input v-model="form.username" type="text" placeholder="请输入账号ID" required />
          </div>
  
          <div class="input-group">
            <label>密码 <span class="required">*</span></label>
            <input v-model="form.password" type="password" placeholder="请输入密码" required />
          </div>
  
          <div class="input-group">
            <label>昵称（务必与游戏用户名一致） <span class="required">*</span></label>
            <input v-model="form.nickname" type="text" placeholder="你在星系中的称呼" required />
          </div>
  
          <div class="input-group">
            <label>电子邮箱（若忘记密码未绑定邮箱请联系管理员） <span class="optional">(选填)</span></label>
            <input v-model="form.email" type="email" placeholder="用于找回密码（可选）" />
          </div>
  
          <div class="actions">
            <button type="submit" class="sc-button">提交申请</button>
            <router-link to="/login" class="back-link">已有权限？返回登录</router-link>
          </div>
        </form>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref, reactive } from 'vue';
  import axios from 'axios';
  import { useRouter } from 'vue-router';
  
  const router = useRouter();
  const form = reactive({
    username: '',
    password: '',
    nickname: '',
    email: '' // 默认为空字符串
  });
  
  const handleRegister = async () => {
    try {
      const res = await axios.post(`${import.meta.env.VITE_GAME_USER_QUERY_API}/register`, form);
      if (res.data.code == "200") {
        alert("注册成功！欢迎加入鹿港。");
        router.push('/login');
      } else {
        console.log("注册失败：",res.data);
        alert("注册失败：" + res.data);
      }
    } catch (err) {
      console.error("注册请求异常:", err);
      alert("连接母舰失败，请检查网络。");
    }
  };
  </script>
  
  <style scoped>
  /* 核心科幻风格样式 */
  .register-container {
    background: radial-gradient(circle at center, #0a1f25 0%, #050b0d 100%);
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
  }
  
  .register-box {
    background: rgba(0, 37, 41, 0.9);
    padding: 40px;
    border: 1px solid #00f2ff;
    box-shadow: 0 0 20px rgba(0, 242, 255, 0.2);
    width: 400px;
    backdrop-filter: blur(10px);
  }
  
  .title {
    color: #00f2ff;
    text-align: center;
    margin-bottom: 30px;
    letter-spacing: 4px;
  }
  
  .input-group {
    margin-bottom: 20px;
  }
  
  .input-group label {
    display: block;
    color: #dfdfdf;
    margin-bottom: 8px;
    font-size: 14px;
  }
  
  .required { color: #ff4d4d; }
  .optional { color: #888; font-size: 12px; }
  
  input {
    width: 100%;
    padding: 12px;
    background: rgba(0, 0, 0, 0.3);
    border: 1px solid #034b54;
    color: #fff;
    outline: none;
    transition: border 0.3s;
  }
  
  input:focus {
    border-color: #00f2ff;
    box-shadow: 0 0 5px rgba(0, 242, 255, 0.5);
  }
  
  .actions {
    margin-top: 30px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 15px;
  }
  
  .back-link {
    color: #888;
    text-decoration: none;
    font-size: 14px;
  }
  
  .back-link:hover { color: #00f2ff; }
  </style>