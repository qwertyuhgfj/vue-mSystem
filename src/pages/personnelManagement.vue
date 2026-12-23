<template>
    <div class="admin-container">
      <div class="admin-header">
        <div class="header-left">
          <span class="pulse-dot"></span>
          <h1 class="admin-title">舰队指挥中心 / <span class="en">COMMAND CENTER</span></h1>
        </div>
        <div class="stats-overview">
          <div class="stat-item">总舰员: <span class="cyan">{{ userList.length }}</span></div>
        </div>
      </div>
  
      <div class="action-bar">
        <div class="search-box">
          <input type="text" placeholder="输入舰员编号或昵称..." v-model="searchQuery">
        </div>
        <button class="cyber-btn" @click="openAddDialog">新增账号</button>
      </div>
  
      <div class="table-wrapper">
        <table class="cyber-table">
          <thead>
            <tr>
              <th>舰员信息</th>
              <th>权限角色</th>
              <th>账号状态</th>
              <th><i class="icon-trophy"></i> 天梯胜场</th>
              <th><i class="icon-star"></i> 贡献度</th>
              <th>加入时间</th>
              <th>管理操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in filteredList" :key="user.id" class="table-row">
              <td>
                <div class="user-info">
                  <span class="nickname">{{ user.nickname }}</span>
                  <span class="username">ID: {{ user.username }}</span>
                </div>
              </td>
              <td>
                <span :class="['role-tag', user.role.toLowerCase()]">{{ user.role }}</span>
              </td>
              <td>
                <span :class="['status-indicator',  user.status === 1 ? 'active' : 'inactive' ]"></span>
                {{ user.status === 1 ? '正常' : '封禁' }}
              </td>
              <td class="victory-cell">{{ user.victory }} <span>WIN</span></td>
              <td class="contribute-cell">{{ user.contribute }} <span>CP</span></td>
              <td class="time-cell">{{ formatDate(user.createTime) }}</td>
              <td class="actions">
                <button @click="openEditDialog(user)" class="btn-text">修改</button>
                <button @click="openDeleteDialog(user)" class="btn-text warning">删除</button>
                <button @click="openStatusDialog(user)" class="btn-text warning">
                  <span v-if="user.status === 1">
                    权限封锁
                  </span>
                  <span v-else class="btn-open">
                    权限开放
                  </span>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- 新增账号弹窗 -->
      <div v-if="isAddDialogOpen" class="cyber-modal-mask" @click.self="closeAllDialogs">
        <div class="cyber-modal">
          <div class="cyber-modal-header">
            <div class="cyber-modal-title">新增账号</div>
            <button class="cyber-modal-close" @click="closeAllDialogs">×</button>
          </div>
          <div class="cyber-modal-body">
            <div v-if="modalError" class="cyber-alert">{{ modalError }}</div>

            <div class="cyber-form">
              <label class="cyber-label">用户名 *</label>
              <input class="cyber-input" v-model.trim="addForm.username" placeholder="例如：pilot_01" />

              <label class="cyber-label">密码 *</label>
              <input class="cyber-input" type="password" v-model="addForm.password" placeholder="请输入密码" />

              <label class="cyber-label">昵称 *</label>
              <input class="cyber-input" v-model.trim="addForm.nickname" placeholder="例如：星港引航员" />

              <label class="cyber-label">电子邮箱（可选）</label>
              <input class="cyber-input" v-model.trim="addForm.email" placeholder="name@example.com" />
            </div>
          </div>
          <div class="cyber-modal-footer">
            <button class="cyber-btn ghost" @click="closeAllDialogs" :disabled="isSaving">取消</button>
            <button class="cyber-btn" @click="submitAdd" :disabled="isSaving">
              {{ isSaving ? '提交中...' : '确认新增' }}
            </button>
          </div>
        </div>
      </div>

      <!-- 修改账号弹窗 -->
      <div v-if="isEditDialogOpen" class="cyber-modal-mask" @click.self="closeAllDialogs">
        <div class="cyber-modal">
          <div class="cyber-modal-header">
            <div class="cyber-modal-title">修改账号</div>
            <button class="cyber-modal-close" @click="closeAllDialogs">×</button>
          </div>
          <div class="cyber-modal-body">
            <div v-if="modalError" class="cyber-alert">{{ modalError }}</div>

            <div class="cyber-form">
              <label class="cyber-label">用户名 *</label>
              <input class="cyber-input" v-model.trim="editForm.username" placeholder="例如：pilot_01" />

              <label class="cyber-label">密码</label>
              <input class="cyber-input" type="password" v-model="editForm.password" placeholder="留空则不修改密码" />

              <label class="cyber-label">昵称 *</label>
              <input class="cyber-input" v-model.trim="editForm.nickname" placeholder="例如：星港引航员" />

              <label class="cyber-label">电子邮箱（可选）</label>
              <input class="cyber-input" v-model.trim="editForm.email" placeholder="name@example.com" />

              <label class="cyber-label">用户权限（例如 root）*</label>
              <select class="cyber-input" v-model="editForm.role">
                <option value="admin">admin</option>
                <option value="user">user</option>
              </select>
            </div>
          </div>
          <div class="cyber-modal-footer">
            <button class="cyber-btn ghost" @click="closeAllDialogs" :disabled="isSaving">取消</button>
            <button class="cyber-btn" @click="submitEdit" :disabled="isSaving">
              {{ isSaving ? '提交中...' : '确认修改' }}
            </button>
          </div>
        </div>
      </div>

      <!-- 删除确认弹窗 -->
      <div v-if="isDeleteDialogOpen" class="cyber-modal-mask" @click.self="closeAllDialogs">
        <div class="cyber-modal danger">
          <div class="cyber-modal-header">
            <div class="cyber-modal-title">删除账号</div>
            <button class="cyber-modal-close" @click="closeAllDialogs">×</button>
          </div>
          <div class="cyber-modal-body">
            <div v-if="modalError" class="cyber-alert">{{ modalError }}</div>
            <div class="cyber-confirm-text">
              即将删除账号：
              <span class="highlight">{{ deletingUser?.username }}</span>
              （昵称：{{ deletingUser?.nickname }}）
              <br />
              此操作不可撤销。
            </div>
          </div>
          <div class="cyber-modal-footer">
            <button class="cyber-btn ghost" @click="closeAllDialogs" :disabled="isSaving">取消</button>
            <button class="cyber-btn danger-btn" @click="submitDelete" :disabled="isSaving">
              {{ isSaving ? '删除中...' : '确认删除' }}
            </button>
          </div>
        </div>
      </div>

      <!-- 状态切换确认弹窗 -->
      <div v-if="isStatusDialogOpen" class="cyber-modal-mask" @click.self="closeAllDialogs">
        <div class="cyber-modal" :class="{ danger: statusUser?.status === 1 }">
          <div class="cyber-modal-header">
            <div class="cyber-modal-title">
              {{ statusUser?.status === 1 ? '权限封锁' : '权限开放' }}
            </div>
            <button class="cyber-modal-close" @click="closeAllDialogs">×</button>
          </div>
          <div class="cyber-modal-body">
            <div v-if="modalError" class="cyber-alert">{{ modalError }}</div>
            <div class="cyber-confirm-text">
              目标账号：<span class="highlight">{{ statusUser?.username }}</span>（昵称：{{ statusUser?.nickname }}）
              <br />
              将执行：
              <span :style="{ color: statusUser?.status === 1 ? '#ff4444' : '#00ff88', fontWeight: '700' }">
                {{ statusUser?.status === 1 ? '封锁' : '开放' }}
              </span>
              。
            </div>
          </div>
          <div class="cyber-modal-footer">
            <button class="cyber-btn ghost" @click="closeAllDialogs" :disabled="isSaving">取消</button>
            <button
              class="cyber-btn"
              :class="{ 'danger-btn': statusUser?.status === 1 }"
              @click="submitToggleStatus"
              :disabled="isSaving"
            >
              {{ isSaving ? '提交中...' : '确认执行' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref, computed ,onMounted} from 'vue';
  import type { Users } from '../interfaces/interfaces';
  import axios from 'axios';
  const isLoading = ref(true);
  
  const searchQuery = ref('');
  
  // 模拟数据（实际开发中通过 API 获取）
  const userList = ref<Users[]>([]);

  const API_BASE = `${import.meta.env.VITE_GAME_USER_QUERY_API}`;
  const isSaving = ref(false);
  const modalError = ref('');

  const isAddDialogOpen = ref(false);
  const isEditDialogOpen = ref(false);
  const isDeleteDialogOpen = ref(false);
  const isStatusDialogOpen = ref(false);

  const addForm = ref({
    username: '',
    password: '',
    nickname: '',
    email: '',
  });
  const editForm = ref({
    id: 0,
    username: '',
    password: '',
    nickname: '',
    email: '',
    role: 'user',
  });

  const deletingUser = ref<Users | null>(null);
  const statusUser = ref<Users | null>(null);
  
  const filteredList = computed(() => {
    return userList.value.filter(u => 
      u.nickname.includes(searchQuery.value) || u.username.includes(searchQuery.value)
    );
  });
  
  const formatDate = (dateStr: string) => dateStr.split(' ')[0];

  const closeAllDialogs = () => {
    isAddDialogOpen.value = false;
    isEditDialogOpen.value = false;
    isDeleteDialogOpen.value = false;
    isStatusDialogOpen.value = false;
    modalError.value = '';
    isSaving.value = false;
  };

  const openAddDialog = () => {
    modalError.value = '';
    addForm.value = { username: '', password: '', nickname: '', email: '' };
    isAddDialogOpen.value = true;
  };

  const openEditDialog = (user: Users) => {
    modalError.value = '';
    const roleRaw = (user.role || 'user').toString().toLowerCase();
    const safeRole: 'root' | 'admin' | 'user' = roleRaw === 'root' || roleRaw === 'admin' || roleRaw === 'user' ? (roleRaw as any) : 'user';
    editForm.value = {
      id: user.id,
      username: user.username ?? '',
      password: '',
      nickname: user.nickname ?? '',
      email: user.email ?? '',
      role: safeRole,
    };
    isEditDialogOpen.value = true;
  };

  const openDeleteDialog = (user: Users) => {
    modalError.value = '';
    deletingUser.value = user;
    isDeleteDialogOpen.value = true;
  };

  const openStatusDialog = (user: Users) => {
    modalError.value = '';
    statusUser.value = user;
    isStatusDialogOpen.value = true;
  };

  const getAuthHeaders = () => {
    const token = localStorage.getItem('Harbor');
    return token ? { 'Authorization': `Bearer ${token}` } : {};
  };

  const submitAdd = async () => {
    if (!addForm.value.username || !addForm.value.password || !addForm.value.nickname) {
      modalError.value = '请填写必填项：用户名、密码、昵称。';
      return;
    }

    isSaving.value = true;
    modalError.value = '';
    try {
      const payload = {
        username: addForm.value.username,
        password: addForm.value.password,
        nickname: addForm.value.nickname,
        email: addForm.value.email || '',
      };

      const res = await axios.post(`${API_BASE}/register`, payload, { headers: getAuthHeaders() });
      const ok = res?.data?.code ? res.data.code === 200 : res.status === 200;
      if (!ok) throw new Error(res?.data?.message || '新增失败');

      closeAllDialogs();
      await fetchUsers();
    } catch (e: any) {
      modalError.value = e?.message || '新增失败，请稍后重试。';
    } finally {
      isSaving.value = false;
    }
  };

  const submitEdit = async () => {
    if (!editForm.value.id || !editForm.value.username || !editForm.value.nickname || !editForm.value.role) {
      modalError.value = '请填写必填项：用户名、昵称、用户权限。';
      return;
    }

    isSaving.value = true;
    modalError.value = '';
    try {
      const payload: Record<string, any> = {
        id: editForm.value.id,
        username: editForm.value.username,
        nickname: editForm.value.nickname,
        email: editForm.value.email || '',
        role: editForm.value.role,
      };

      if (editForm.value.password) payload.password = editForm.value.password;

      const res = await axios.post(`${API_BASE}/UpdateTransaction`, payload, { headers: getAuthHeaders() });
      console.log(res);
      const ok = res?.data?.code ? res.data.code == 200 : res.status == 200;
      if (!ok) throw new Error(res?.data?.message || '修改失败');

      closeAllDialogs();
      await fetchUsers();
    } catch (e: any) {
      modalError.value = e?.message || '修改失败，请稍后重试。';
    } finally {
      isSaving.value = false;
    }
  };

  const submitDelete = async () => {
    if (!deletingUser.value?.id) {
      modalError.value = '未选中要删除的账号。';
      return;
    }
    isSaving.value = true;
    modalError.value = '';
    try {
      const res = await axios.post(`${API_BASE}/deleteAccount/${deletingUser.value.username}`, null, { headers: getAuthHeaders() });
      console.log(res);
      const ok = res?.data?.code ? res.data.code == 200 : res.status == 200;
      if (!ok) throw new Error(res?.data?.msg || '删除失败');

      closeAllDialogs();
      await fetchUsers();
    } catch (e: any) {
      modalError.value = e?.message || '删除失败，请稍后重试。';
    } finally {
      isSaving.value = false;
    }
  };

  const submitToggleStatus = async () => {
    if (!statusUser.value?.id) {
      modalError.value = '未选中要操作的账号。';
      return;
    }

    isSaving.value = true;
    modalError.value = '';
    try {
      const res = await axios.post(`${API_BASE}/updateStatus/${statusUser.value.id}`, null, { headers: getAuthHeaders() });
      const ok = res?.data?.code ? res.data.code === 200 : res.status === 200;
      if (!ok) throw new Error(res?.data?.message || '状态更新失败');

      closeAllDialogs();
      await fetchUsers();
    } catch (e: any) {
      modalError.value = e?.message || '状态更新失败，请稍后重试。';
    } finally {
      isSaving.value = false;
    }
  };
  
  
  const fetchUsers = async () => {
    try {
        isLoading.value = true;
        const token = localStorage.getItem('Harbor'); 
        const response = await axios.get(`${API_BASE}/queryAccount`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        userList.value = response.data;
        console.log('获取舰队成员成功:', response.data);
    } catch (error) {
        console.error('获取舰队成员失败:', error);
    } finally {
        isLoading.value = false;
    }
  };
  onMounted(() => {
    fetchUsers();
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
    /* position: relative; */
    overflow: hidden;
    /* position: fixed; */
    top: 60px;
    left: 0;
    height: 100%;
    background-color: #000c0e;
    background-image: 
        /* 第一层：点阵 */
        radial-gradient(rgba(0, 242, 255, 0.15) 1px, transparent 0),
        /* 第二层：非常淡的水平扫描线（可选） */
        linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%),
        linear-gradient(90deg, rgba(255, 0, 0, 0.03), rgba(0, 255, 0, 0.01), rgba(0, 0, 255, 0.03));
    
    background-size: 40px 40px, 100% 4px, 100% 100%;
    z-index: -3;
  }
  .stats-overview {
    display: flex;
    position: relative;
    top: 10px;
    right: 70px;
  }
  
  
  .admin-header {
    margin-right:10%;
    margin-left:10%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid rgba(0, 242, 255, 0.3);
    padding-bottom: 20px;
    margin-bottom: 30px;
  }
  
  .admin-title {
    font-size: 24px;
    letter-spacing: 2px;
    color: #fff;
    margin: 0;
  }
  
  .en { color: rgba(0, 242, 255, 0.6); font-size: 16px; }
  
  .pulse-dot {
    display: inline-block;
    width: 10px; height: 10px;
    background: #00f2ff;
    border-radius: 50%;
    margin-right: 15px;
    box-shadow: 0 0 10px #00f2ff;
    animation: pulse 2s infinite;
  }
  
  @keyframes pulse { 0% { opacity: 1; } 50% { opacity: 0.3; } 100% { opacity: 1; } }
  
  .table-wrapper {
    border-radius: 4px;
    width: 100%;
    display: flex;
    justify-content: center;
  }
  
  .cyber-table {

    min-width: 80%;
    border-collapse: collapse;
    text-align: left;
    border: 1px solid rgba(0, 242, 255, 0.2);
  }
  
  .cyber-table th {
    background: rgba(0, 242, 255, 0.1);
    padding: 15px;
    font-size: 14px;
    color: #00f2ff;
    text-transform: uppercase;
  }
  
  .cyber-table td {
    padding: 15px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  }
  
  .table-row:hover {
    background: rgba(0, 242, 255, 0.05);
    box-shadow: inset 0 0 15px rgba(0, 242, 255, 0.1);
  }
  
  /* 单元格修饰 */
  .user-info .nickname { display: block; font-weight: bold; color: #fff; }
  .user-info .username { font-size: 12px; color: #888; }
  
  .role-tag {
    padding: 2px 8px;
    font-size: 12px;
    border: 1px solid;
  }
  .role-tag.admin { color: #ffcc00; border-color: #ffcc00; background: rgba(255, 204, 0, 0.1); }
  .role-tag.user { color: #00f2ff; border-color: #00f2ff; background: rgba(0, 242, 255, 0.1); }
  .role-tag.root { color: #ff4444; border-color: #ff4444; background: rgba(255, 68, 68, 0.1); }
  
  .victory-cell { color: #00f2ff; font-weight: bold; }
  .victory-cell span { font-size: 10px; opacity: 0.6; }
  
  .contribute-cell { color: #ffcc00; font-weight: bold; }
  .contribute-cell span { font-size: 10px; opacity: 0.6; }
  
  .status-indicator {
    display: inline-block;
    width: 8px; height: 8px;
    border-radius: 50%;
    margin-right: 5px;
  }
  .status-indicator.active 
  { background: #00ff88; box-shadow: 0 0 5px #00ff88; }
  .status-indicator.inactive 
  { background: #ff4444; box-shadow: 0 0 5px #ff4444; }
  
  .actions .btn-text {
    background: none; border: none; color: #00f2ff; cursor: pointer; margin-right: 15px;
    font-family: inherit;
  }
  .actions .warning { color: #ff4444; }
  
  /* 搜索框 */
  .action-bar { margin-bottom: 20px; display: flex; gap: 20px;margin-right:10%;
    margin-left:10%; }
  .search-box input {
    background: rgba(0, 0, 0, 0.3);
    border: 1px solid rgba(0, 242, 255, 0.4);
    padding: 10px 20px;
    color: #fff;
    width: 300px;
    font-family: inherit;
  }

  .cyber-btn {
    background: rgba(0, 242, 255, 0.08);
    border: 1px solid rgba(0, 242, 255, 0.5);
    color: #00f2ff;
    padding: 10px 16px;
    font-family: inherit;
    cursor: pointer;
    letter-spacing: 1px;
    transition: all 0.2s ease;
  }
  .cyber-btn:hover { box-shadow: 0 0 12px rgba(0, 242, 255, 0.25); }
  .cyber-btn:disabled { opacity: 0.6; cursor: not-allowed; }
  .cyber-btn.ghost {
    background: transparent;
    border-color: rgba(255, 255, 255, 0.18);
    color: rgba(255, 255, 255, 0.85);
  }
  .cyber-btn.danger-btn {
    background: rgba(255, 68, 68, 0.12);
    border-color: rgba(255, 68, 68, 0.65);
    color: #ff4444;
  }

  .cyber-modal-mask {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.72);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
  }

  .cyber-modal {
    width: 560px;
    max-width: calc(100vw - 40px);
    border: 1px solid rgba(0, 242, 255, 0.35);
    background: rgba(0, 12, 14, 0.92);
    box-shadow: 0 0 22px rgba(0, 242, 255, 0.12);
    backdrop-filter: blur(6px);
  }
  .cyber-modal.danger {
    border-color: rgba(255, 68, 68, 0.5);
    box-shadow: 0 0 22px rgba(255, 68, 68, 0.08);
  }

  .cyber-modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 16px;
    border-bottom: 1px solid rgba(0, 242, 255, 0.18);
  }
  .cyber-modal-title {
    color: #fff;
    letter-spacing: 2px;
    font-weight: 700;
  }
  .cyber-modal-close {
    border: none;
    background: transparent;
    color: rgba(255, 255, 255, 0.75);
    font-size: 22px;
    cursor: pointer;
    line-height: 1;
  }
  .cyber-modal-body { padding: 16px; }
  .cyber-modal-footer {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
    padding: 14px 16px 16px;
    border-top: 1px solid rgba(255, 255, 255, 0.06);
  }

  .cyber-form {
    display: grid;
    grid-template-columns: 1fr;
    gap: 10px;
  }
  .cyber-label {
    font-size: 12px;
    color: rgba(0, 242, 255, 0.7);
    letter-spacing: 1px;
    margin-top: 6px;
  }
  .cyber-input {
    background: rgba(0, 0, 0, 0.32);
    border: 1px solid rgba(0, 242, 255, 0.35);
    padding: 10px 12px;
    color: #fff;
    font-family: inherit;
    outline: none;
  }
  .cyber-input:focus { box-shadow: 0 0 0 2px rgba(0, 242, 255, 0.12); }

  .cyber-alert {
    border: 1px solid rgba(255, 68, 68, 0.55);
    background: rgba(255, 68, 68, 0.08);
    color: rgba(255, 255, 255, 0.9);
    padding: 10px 12px;
    margin-bottom: 12px;
    font-size: 12px;
  }

  .cyber-confirm-text {
    color: rgba(255, 255, 255, 0.88);
    line-height: 1.8;
  }
  .highlight { color: #00f2ff; font-weight: 700; }
  .btn-open{
    color: #00ff88;
    text-decoration: none;
  }
  </style>
