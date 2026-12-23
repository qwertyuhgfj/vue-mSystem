<template>
  <div class="rank-container">
    <header class="rank-header">
      <div>
        <h1 class="rank-title">贡献度管理 / <span class="en">CONTRIBUTION RANK</span></h1>
        <p class="rank-subtitle">进入页面后会自动向后端请求最新贡献度数据（接口已预留，待你接入）。</p>
      </div>
    </header>

    <section class="rank-content">
      <div class="table-header">
        <div class="left">
          <span class="dot"></span>
          <span>当前记录数：{{ contributeList.length }}</span>
        </div>
        <div class="right">
          <input
            v-model.trim="searchQuery"
            type="text"
            class="search-input"
            placeholder="按用户名搜索..."
          />
          <button class="refresh-btn" @click="fetchContribute" :disabled="isLoading">
            {{ isLoading ? '同步中...' : '手动同步' }}
          </button>
        </div>
      </div>

      <div class="table-wrapper">
        <table class="cyber-table">
          <thead>
            <tr>
              <th>#</th>
              <th>舰员</th>
              <th>昵称</th>
              <th>当前贡献度</th>
              <th>编辑</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="!isLoading && pagedList.length === 0">
              <td colspan="5" class="empty-tip">
                暂无数据，请接入后端接口或稍后重试。
              </td>
            </tr>
            <tr v-for="(user, index) in pagedList" :key="user.id" class="table-row">
              <td>{{ (currentPage - 1) * pageSize + index + 1 }}</td>
              <td>{{ user.username }}</td>
              <td>{{ user.nickname }}</td>
              <td class="value-cell">
                <span class="value">{{ user.contribute }}</span>
                <span class="unit">CP</span>
              </td>
              <td class="ops-cell">
                <button class="mini-btn minus" @click="changeContribute(user, -10)">-10</button>
                <button class="mini-btn plus" @click="changeContribute(user, 10)">+10</button>
                <input
                  class="mini-input"
                  type="number"
                  v-model.number="editValues[user.id]"
                  placeholder="自定义"
                  @keydown.stop
                />
                <button class="mini-btn apply" @click="applyCustomContribute(user)">设定</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-if="totalPages > 1" class="pager">
        <button
          class="pager-btn"
          :disabled="currentPage === 1"
          @click="currentPage--"
        >
          上一页
        </button>
        <span class="pager-info">
          第 {{ currentPage }} / {{ totalPages }} 页
        </span>
        <button
          class="pager-btn"
          :disabled="currentPage === totalPages"
          @click="currentPage++"
        >
          下一页
        </button>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import type { Users } from '../interfaces/interfaces';
import axios from 'axios';

const isLoading = ref(false);
const contributeList = ref<Users[]>([]);
const editValues = ref<Record<number, number | null>>({});
const searchQuery = ref('');
const currentPage = ref(1);
const pageSize = ref(10);

// TODO: 将下面两个常量替换为你的实际后端接口地址
// 例如：'/api/contribute/list'、'/api/contribute/update'
const CONTRIBUTE_QUERY_API = `${import.meta.env.VITE_GAME_USER_QUERY_API}/queryAllContributeCount`;
const CONTRIBUTE_UPDATE_API = `${import.meta.env.VITE_GAME_USER_QUERY_API}/updateContributeCount`;

const filteredList = computed(() => {
  const q = searchQuery.value.toLowerCase();
  if (!q) return contributeList.value;
  return contributeList.value.filter(
    u =>
      u.username.toLowerCase().includes(q) ||
      (u.nickname && u.nickname.toLowerCase().includes(q)),
  );
});

const sortedList = computed(() =>
  [...filteredList.value].sort((a, b) => b.contribute - a.contribute),
);

const totalPages = computed(() =>
  sortedList.value.length === 0 ? 1 : Math.ceil(sortedList.value.length / pageSize.value),
);

const pagedList = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  return sortedList.value.slice(start, start + pageSize.value);
});

watch(
  () => [searchQuery.value, sortedList.value.length],
  () => {
    currentPage.value = 1;
  },
);

const fetchContribute = async () => {
  isLoading.value = true;
  try {
    if (!CONTRIBUTE_QUERY_API) { 
      console.warn('TODO: 请在 contributeManagement.vue 中配置 CONTRIBUTE_QUERY_API');
      return;
    }
    const token = localStorage.getItem('Harbor');
    const res = await axios.get(CONTRIBUTE_QUERY_API, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    contributeList.value = res.data.data;
  } catch (e) {
    console.error('获取贡献度数据失败：', e);
  } finally {
    isLoading.value = false;
  }
};

const changeContribute = async (user: Users, delta: number) => {
  const target = contributeList.value.find(u => u.id === user.id);
  if (!target) return;

  const next = target.contribute + delta;
  if (next < 0) return;

  await updateContribute(target, next);
};

const applyCustomContribute = async (user: Users) => {
  const raw = editValues.value[user.id];
  if (raw === null || raw === undefined) return;

  const value = Number(raw);
  if (Number.isNaN(value) || value < 0) return;

  const target = contributeList.value.find(u => u.id === user.id);
  if (!target) return;

  await updateContribute(target, value);
};

const updateContribute = async (target: Users, value: number) => {
  target.contribute = value;

  try {
    if (!CONTRIBUTE_UPDATE_API) {
      console.warn('TODO: 请在 contributeManagement.vue 中配置 CONTRIBUTE_UPDATE_API');
      return;
    }
    const token = localStorage.getItem('Harbor');
    await axios.post(
      CONTRIBUTE_UPDATE_API,
      { id: target.id, contribute: target.contribute },
      { headers: token ? { Authorization: `Bearer ${token}` } : {} },
    );
  } catch (e) {
    console.error('更新贡献度失败：', e);
  }
};

onMounted(() => {
  fetchContribute();
});
</script>

<style scoped>
.rank-container {
  padding: 30px;
  min-height: 90vh;
  min-width: 1140px;
  background-color: #000c0e;
  background-image:
    radial-gradient(rgba(0, 242, 255, 0.15) 1px, transparent 0),
    linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%),
    linear-gradient(90deg, rgba(255, 0, 0, 0.03), rgba(0, 255, 0, 0.01), rgba(0, 0, 255, 0.03));
  background-size: 40px 40px, 100% 4px, 100% 100%;
  color: #e0e0e0;
  font-family: 'Orbitron', "Microsoft YaHei", sans-serif;
}

.rank-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 24px;
  border-bottom: 1px solid rgba(0, 242, 255, 0.25);
  padding-bottom: 12px;
  margin-right:10%;
  margin-left:10%;
}

.rank-title {
  margin: 0;
  font-size: 22px;
  letter-spacing: 2px;
}

.rank-title .en {
  color: rgba(0, 242, 255, 0.7);
  font-size: 14px;
}

.rank-subtitle {
  margin: 6px 0 0;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
}

.rank-content {
  margin-top: 10px;
  margin-right:10%;
    margin-left:10%;
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.table-header .left {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: rgba(0, 242, 255, 0.9);
}

.table-header .right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.search-input {
  padding: 5px 10px;
  border: 1px solid rgba(0, 242, 255, 0.5);
  background: rgba(0, 0, 0, 0.5);
  color: #e0e0e0;
  font-size: 12px;
  outline: none;
}

.search-input:focus {
  box-shadow: 0 0 0 1px rgba(0, 242, 255, 0.4);
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #00f2ff;
  box-shadow: 0 0 10px #00f2ff;
}

.refresh-btn {
  background: rgba(0, 242, 255, 0.08);
  border: 1px solid rgba(0, 242, 255, 0.6);
  color: #00f2ff;
  padding: 6px 14px;
  font-family: inherit;
  font-size: 12px;
  cursor: pointer;
  letter-spacing: 1px;
}

.refresh-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.table-wrapper {
  border-radius: 4px;
  width: 100%;
  display: flex;
  justify-content: center;
}

.cyber-table {
  min-width: 100%;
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

.value-cell {
  color: #ffcc00;
  font-weight: 600;
}

.value-cell .unit {
  font-size: 10px;
  opacity: 0.6;
  margin-left: 4px;
}

.ops-cell {
  display: flex;
  gap: 6px;
  align-items: center;
}

.mini-btn {
  min-width: 46px;
  padding: 4px 8px;
  font-size: 12px;
  border: 1px solid;
  background: transparent;
  color: #e0e0e0;
  cursor: pointer;
}

.mini-btn.plus {
  border-color: #00ff88;
  color: #00ff88;
}

.mini-btn.minus {
  border-color: #ff4444;
  color: #ff7777;
}

.mini-btn.apply {
  border-color: #00f2ff;
  color: #00f2ff;
}

.mini-input {
  width: 70px;
  padding: 4px 6px;
  border: 1px solid rgba(0, 242, 255, 0.5);
  background: rgba(0, 0, 0, 0.5);
  color: #e0e0e0;
  font-size: 12px;
  outline: none;
}

.mini-input:focus {
  box-shadow: 0 0 0 1px rgba(0, 242, 255, 0.4);
}

.empty-tip {
  text-align: center;
  padding: 30px 10px;
  color: rgba(255, 255, 255, 0.6);
  font-size: 13px;
}

.pager {
  margin-top: 14px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  font-size: 12px;
}

.pager-btn {
  padding: 4px 10px;
  border: 1px solid rgba(0, 242, 255, 0.6);
  background: transparent;
  color: #00f2ff;
  cursor: pointer;
  font-size: 12px;
}

.pager-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.pager-info {
  color: rgba(255, 255, 255, 0.7);
}
</style>

