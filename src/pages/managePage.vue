<template>
  <div class="admin-container">
    <div class="admin-header">
      <div class="header-left">
        <span class="pulse-dot"></span>
        <h1 class="admin-title">个人信息 / <span class="en">PROFILE</span></h1>
      </div>
    </div>

    <div class="profile-card">
      <div class="profile-section">
        <h2 class="section-title">基础信息</h2>
        <div class="form-grid">
          <label class="field">
            <span class="label">用户名（不可修改）</span>
            <input
              class="input"
              type="text"
              :value="form.username"
              disabled
            />
          </label>

          <label class="field">
            <span class="label">昵称</span>
            <input
              class="input"
              type="text"
              v-model.trim="form.nickname"
              placeholder="请输入昵称"
            />
          </label>

          <label class="field">
            <span class="label">
              电子邮箱
              <span v-if="originalEmail" class="label-note">（已绑定，无法修改）</span>
            </span>
            <input
              class="input"
              type="email"
              v-model.trim="form.email"
              placeholder="请输入邮箱"
              :disabled="!!originalEmail"
            />
          </label>
        </div>
      </div>

      <div class="profile-section">
        <h2 class="section-title">安全设置</h2>
        <p class="tips">
          登录将通过邮箱验证：请先绑定并验证邮箱，再设置登录密码。
        </p>
        <div class="form-grid">
          <label class="field">
            <span class="label">新密码（留空则不修改）</span>
            <input
              class="input"
              type="password"
              v-model="form.password"
              placeholder="请输入新密码"
            />
          </label>

          <label class="field">
            <span class="label">邮箱验证码</span>
            <div class="code-row">
              <input
                class="input"
                type="text"
                v-model.trim="verifyCode"
                placeholder="请输入收到的验证码"
              />
              <button
                type="button"
                class="btn send"
                @click="sendVerifyCode"
                :disabled="isSendingCode || countdown > 0"
              >
                {{ countdown > 0 ? `重新发送(${countdown}s)` : '发送验证码' }}
              </button>
            </div>
          </label>
        </div>
      </div>

      <div v-if="message" :class="['alert', messageType]">
        {{ message }}
      </div>

      <div class="actions">
        <button class="btn ghost" @click="resetForm" :disabled="isSaving">
          重置
        </button>
        <button class="btn primary" @click="saveProfile" :disabled="isSaving">
          {{ isSaving ? '保存中...' : '保存修改' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { useCounterStore } from '../stores/counter';
import { idText } from 'typescript';

const store = useCounterStore();

const isSaving = ref(false);
const message = ref('');
const messageType = ref<'success' | 'error'>('success');
const originalEmail = ref('');
const verifyCode = ref('');
const isSendingCode = ref(false);
const countdown = ref(0);

const INITIAL_FORM = {
  id: '',
  username: store.username || '',
  nickname: '',
  email: '',
  password: '',
};

const form = ref({ ...INITIAL_FORM });

// 预留后端接口：请按你的后端实际地址修改
const PROFILE_QUERY_API = `${import.meta.env.VITE_GAME_USER_QUERY_API}/queryUsername/`;
const PROFILE_UPDATE_API = `${import.meta.env.VITE_GAME_USER_QUERY_API}/userUpdataAccount`;
const PROFILE_SEND_CODE_API = `${import.meta.env.VITE_GAME_USER_QUERY_API}/sendCode`;

let timer: number | undefined;

const loadProfile = async () => {
  try {
    const token = localStorage.getItem('Harbor');
    if (!token) return;
    const res = await axios.get(`${PROFILE_QUERY_API}${form.value.username || store.username || ''}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = res.data?.data || {};
    form.value.id = data.id || '';
    form.value.username = data.username || store.username || '';
    form.value.nickname = data.nickname || '';
    form.value.email = data.email || '';
    originalEmail.value = data.email || '';
    console.log('加载个人信息成功：', form);
  } catch (e) {
    console.error('加载个人信息失败：', e);
  }
};

const resetForm = () => {
  form.value.password = '';
  message.value = '';

  // 已绑定邮箱时，不允许改成别的邮箱
  if (originalEmail.value && form.value.email !== originalEmail.value) {
    messageType.value = 'error';
    message.value = '当前账号已绑定邮箱，不能更改邮箱地址。';
    return;
  }
  verifyCode.value = '';
};

const saveProfile = async () => {
  message.value = '';
  if (!form.value.username) {
    messageType.value = 'error';
    message.value = '缺少用户名，无法保存。';
    return;
  }

  // 如果要修改密码，必须先输入验证码
  if (form.value.password && !verifyCode.value) {
    messageType.value = 'error';
    message.value = '请输入邮箱验证码后再修改密码。';
    return;
  }

  isSaving.value = true;
  try {
    const token = localStorage.getItem('Harbor');
    const payload: Record<string, any> = {
      id: form.value.id,
      username: form.value.username,
      nickname: form.value.nickname,
      email: form.value.email,
      password : form.value.password,
      verifyCode : verifyCode.value
    };

    const response = await axios.post(PROFILE_UPDATE_API, payload, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    messageType.value = 'success';
    message.value = response.data.data;
    form.value.password = '';
    verifyCode.value = '';
  } catch (e) {
    console.error('保存个人信息失败：', e);
    messageType.value = 'error';
    message.value = '保存失败，请稍后重试。';
  } finally {
    isSaving.value = false;
  }
};

const sendVerifyCode = async () => {
  message.value = '';
  if (!form.value.email) {
    messageType.value = 'error';
    message.value = '请先填写邮箱地址，再发送验证码。';
    return;
  }

  try {
    isSendingCode.value = true;
    const token = localStorage.getItem('Harbor');
    await axios.post(
      PROFILE_SEND_CODE_API,
      { email: form.value.email },
      { headers: token ? { Authorization: `Bearer ${token}` } : {} },
    );

    messageType.value = 'success';
    message.value = '验证码已发送，请检查邮箱。';

    countdown.value = 60;
    if (timer) window.clearInterval(timer);
    timer = window.setInterval(() => {
      if (countdown.value <= 1) {
        countdown.value = 0;
        if (timer) {
          window.clearInterval(timer);
          timer = undefined;
        }
      } else {
        countdown.value -= 1;
      }
    }, 1000);
  } catch (e) {
    console.error('发送验证码失败：', e);
    messageType.value = 'error';
    message.value = '发送验证码失败，请稍后重试。';
  } finally {
    isSendingCode.value = false;
  }
};

onMounted(() => {
  loadProfile();
});
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&display=swap');

.admin-container {
  padding: 30px;
  min-height: 90vh;
  min-width: 1140px;
  color: #e0e0e0;
  font-family: 'Orbitron', "Microsoft YaHei", sans-serif;
  overflow: hidden;
  top: 60px;
  left: 0;
  height: 100%;
  background-color: #000c0e;
  background-image:
    radial-gradient(rgba(0, 242, 255, 0.15) 1px, transparent 0),
    linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%),
    linear-gradient(90deg, rgba(255, 0, 0, 0.03), rgba(0, 255, 0, 0.01), rgba(0, 0, 255, 0.03));
  background-size: 40px 40px, 100% 4px, 100% 100%;
}

.admin-header {
  margin: 0 10% 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid rgba(0, 242, 255, 0.3);
  padding-bottom: 20px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.pulse-dot {
  width: 10px;
  height: 10px;
  background: #00f2ff;
  border-radius: 50%;
  box-shadow: 0 0 10px #00f2ff;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% { opacity: 1; }
  50% { opacity: 0.3; }
  100% { opacity: 1; }
}

.admin-title {
  font-size: 22px;
  letter-spacing: 2px;
  color: #fff;
  margin: 0;
}

.en {
  color: rgba(0, 242, 255, 0.6);
  font-size: 16px;
}

.profile-card {
  margin: 0 10%;
  background: rgba(0, 0, 0, 0.55);
  border: 1px solid rgba(0, 242, 255, 0.3);
  box-shadow: 0 0 20px rgba(0, 242, 255, 0.15);
  padding: 24px 28px 20px;
}

.profile-section + .profile-section {
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.section-title {
  font-size: 16px;
  margin: 0 0 14px;
  color: #00f2ff;
  letter-spacing: 1px;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px 24px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.label {
  font-size: 12px;
  color: rgba(0, 242, 255, 0.75);
}

.label-note {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.7);
}

.input {
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(0, 242, 255, 0.35);
  padding: 10px 12px;
  color: #fff;
  font-family: inherit;
  outline: none;
}

.input:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.input:focus {
  box-shadow: 0 0 0 2px rgba(0, 242, 255, 0.25);
}

.tips {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
  margin: 0 0 12px;
}

.code-row {
  display: flex;
  gap: 10px;
  align-items: center;
}

.actions {
  margin-top: 22px;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.btn {
  padding: 8px 18px;
  border: 1px solid rgba(0, 242, 255, 0.6);
  background: rgba(0, 242, 255, 0.08);
  color: #00f2ff;
  cursor: pointer;
  font-family: inherit;
  letter-spacing: 1px;
}

.btn.ghost {
  background: transparent;
  border-color: rgba(255, 255, 255, 0.25);
  color: rgba(255, 255, 255, 0.9);
}

.btn.primary:hover {
  box-shadow: 0 0 15px rgba(0, 242, 255, 0.4);
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn.send {
  white-space: nowrap;
  padding-inline: 12px;
}

.alert {
  margin-top: 16px;
  padding: 10px 12px;
  font-size: 12px;
  border-radius: 2px;
}

.alert.success {
  border: 1px solid rgba(0, 255, 136, 0.7);
  background: rgba(0, 255, 136, 0.08);
}

.alert.error {
  border: 1px solid rgba(255, 68, 68, 0.7);
  background: rgba(255, 68, 68, 0.08);
}
</style>