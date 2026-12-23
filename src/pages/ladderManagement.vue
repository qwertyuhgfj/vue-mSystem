<template>
  <div class="rank-container">
    <header class="rank-header">
      <div>
        <h1 class="rank-title">天梯胜场管理 / <span class="en">LADDER VICTORY</span></h1>
        <p class="rank-subtitle">进入页面后会自动向后端请求最新胜场数据</p>
      </div>
    </header>

    <section class="rank-content">
      <div class="table-header">
        <div class="left">
          <span class="dot"></span>
          <span>当前记录数：{{ ladderList.length }}</span>
        </div>
        <div class="right">
          <input
            v-model.trim="searchQuery"
            type="text"
            class="search-input"
            placeholder="按用户名搜索..."
          />
          <button class="refresh-btn" @click="fetchLadder" :disabled="isLoading">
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
              <th>当前胜场</th>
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
                <span class="value">{{ user.victory }}</span>
                <span class="unit">WIN</span>
              </td>
              <td class="ops-cell">
                <button class="mini-btn minus" @click="changeVictory(user, -1)">-1</button>
                <button class="mini-btn plus" @click="changeVictory(user, 1)">+1</button>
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
import type { VictoryCount } from '../interfaces/interfaces';
import axios from 'axios';

const isLoading = ref(false);
const ladderList = ref<VictoryCount[]>([]);
const searchQuery = ref('');
const currentPage = ref(1);
const pageSize = ref(10);

// TODO: 将下面两个常量替换为你的实际后端接口地址
// 例如：'/api/ladder/list'、'/api/ladder/update'
const LADDER_QUERY_API = `${import.meta.env.VITE_GAME_USER_QUERY_API}/queryAllVictorCount`;
const LADDER_UPDATE_API = `${import.meta.env.VITE_GAME_USER_QUERY_API}/updateVictorCount`;

const filteredList = computed(() => {
  const q = searchQuery.value.toLowerCase();
  if (!q) return ladderList.value;
  return ladderList.value.filter(
    u =>
      u.username.toLowerCase().includes(q) ||
      (u.nickname && u.nickname.toLowerCase().includes(q)),
  );
});

const sortedList = computed(() =>
  [...filteredList.value].sort((a, b) => b.victory - a.victory),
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

const fetchLadder = async () => {
  isLoading.value = true;
  try {
    const token = localStorage.getItem('Harbor');
    const res = await axios.get(LADDER_QUERY_API, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    ladderList.value = res.data.data;
  } catch (e) {
    console.error('获取天梯胜场数据失败：', e);
  } finally {
    isLoading.value = false;
  }
};

const changeVictory = async (user: VictoryCount, delta: number) => {
  const target = ladderList.value.find(u => u.id === user.id);
  if (!target) return;

  const next = target.victory + delta;
  if (next < 0) return;

  target.victory = next;

  try {
    const token = localStorage.getItem('Harbor');
    await axios.post(
      LADDER_UPDATE_API,
      { id: target.id, victory: target.victory },
      { headers: token ? { Authorization: `Bearer ${token}` } : {} },
    );
  } catch (e) {
    console.error('更新天梯胜场失败：', e);
  }
};

onMounted(() => {
  fetchLadder();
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
  margin-right: 5%;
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
  color: #00f2ff;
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
}

.mini-btn {
  min-width: 40px;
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

.empty-tip {
  text-align: center;
  padding: 30px 10px;
  color: rgba(255, 255, 255, 0.6);
  font-size: 13px;
}
</style>

