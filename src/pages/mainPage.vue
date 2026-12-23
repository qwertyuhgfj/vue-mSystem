<template>
    <div id="container" ref="containerRef">
        <div class="scanline"></div>

        <!-- 第一屏：主页 -->
        <section class="screen main-screen">
            <div class="title">欢迎来到鹿港</div>

            <div class="main">
                <div class="side-nav">
                    <router-link to="/introduce" class="nav-button">
                        <span class="btn-text">舰队介绍</span>
                    </router-link>
                    <router-link to="/history" class="nav-button">
                        <span class="btn-text">历史</span>
                    </router-link>
                    <router-link to="/regulations" class="nav-button">
                        <span class="btn-text">规章制度</span>
                    </router-link>
                </div>
                <div class="content-wrapper">
                    <div class="content-header">
                        <span class="status-dot"></span>
                        CASTRA II // SHERMAN // GIRAFFE HARBOR
                    </div>
                    <div class="scroll-area">
                        <router-view></router-view>
                    </div>
                </div>
            </div>

            <div class="scroll-hint">↓ 滚动查看天梯排行榜</div>
        </section>

        <!-- 第二屏：天梯排行榜 -->
        <section class="screen leaderboard-screen">
            <div class="title">天梯排行榜</div>
            <div class="lb-en">LEADERBOARD // TOP 10</div>

            <div class="leaderboard">
                <div
                    v-for="(item, index) in top10"
                    :key="item.id"
                    class="lb-row"
                    :class="'lb-rank-' + (index + 1)"
                >
                    <span class="lb-rank">{{ index + 1 }}</span>
                    <span class="lb-nickname">{{ item.nickname || item.username }}</span>
                    <span class="lb-username">{{ item.username }}</span>
                    <span class="lb-victory">{{ item.victory }}<em>WIN</em></span>
                </div>
                <div v-if="top10.length === 0" class="lb-empty">暂无排行数据</div>
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import axios from 'axios';
import type { VictoryCount } from '../interfaces/interfaces';

const containerRef = ref<HTMLElement | null>(null);
const top10 = ref<VictoryCount[]>([]);

const fetchLeaderboard = async () => {
    try {
        const token = localStorage.getItem('Harbor');
        const res = await axios.get(`${import.meta.env.VITE_GAME_USER_QUERY_API}/queryAllVictorCount`, {
            headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        const list: VictoryCount[] = res.data.data || [];
        top10.value = [...list].sort((a, b) => b.victory - a.victory).slice(0, 10);
    } catch (e) {
        console.error('获取天梯排行榜失败：', e);
    }
};

let isScrolling = false;
const handleWheel = (e: WheelEvent) => {
    const container = containerRef.value;
    if (!container) return;
    e.preventDefault();
    if (isScrolling) return;

    const screenHeight = container.clientHeight;
    const currentTop = container.scrollTop;
    const maxTop = container.scrollHeight - container.clientHeight;

    let targetTop: number;
    if (e.deltaY > 0) {
        targetTop = Math.min(currentTop + screenHeight, maxTop);
    } else {
        targetTop = Math.max(currentTop - screenHeight, 0);
    }

    isScrolling = true;
    container.scrollTo({ top: targetTop, behavior: 'smooth' });
    setTimeout(() => {
        isScrolling = false;
    }, 700);
};

onMounted(() => {
    containerRef.value?.addEventListener('wheel', handleWheel, { passive: false });
    fetchLeaderboard();
});

onUnmounted(() => {
    containerRef.value?.removeEventListener('wheel', handleWheel);
});
</script>
<style scoped>
/* 引入科幻字体并设定全局中文字体栈 */
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&display=swap');

/* 全局变量，方便修改颜色 */
:host {
    --cyan: #00f2ff;
    --dark-bg: rgba(0, 18, 20, 0.8);
}

#container {
    display: block;
    height: 100vh;
    background-color: #000c0e;
    /* 优化点阵背景，使其更深邃 */
    background-image:
        radial-gradient(rgba(0, 242, 255, 0.1) 1px, transparent 0);
    background-size: 30px 30px;
    font-family: 'Orbitron', "Microsoft YaHei", "PingFang SC", sans-serif;
    color: #e0e0e0;
    overflow-x: hidden;
    overflow-y: auto;
    scroll-behavior: smooth;
    scroll-snap-type: y mandatory;
    min-width: 1200px;
}

/* 每一屏占满视口，用于整屏滑动 */
.screen {
    height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
    scroll-snap-align: start;
    scroll-snap-stop: always;
    overflow: hidden;
}

/* 扫描线动画效果 */
.scanline {
    position: fixed;
    top: 0; left: 0; width: 100%; height: 100%;
    background: linear-gradient(to bottom, transparent 50%, rgba(0, 242, 255, 0.02) 50%);
    background-size: 100% 4px;
    z-index: 10;
    pointer-events: none;
}

.title {
    margin-top: 60px;
    font-size: 48px;
    font-weight: 700;
    letter-spacing: 8px;
    text-shadow: 0 0 15px var(--cyan);
    animation: titleGlow 3s infinite alternate;
    color: #ffffff;
    text-shadow: 0 0 8px #00f2ff;
}

@keyframes titleGlow {
    from { opacity: 0.8; }
    to { opacity: 1; text-shadow: 0 0 25px var(--cyan); }
}

.main {
    display: flex;
    gap: 40px;
    margin-top: 60px;
    width: 1200px;
    height: 600px;
}

/* 侧边按钮优化 */
.side-nav {
    display: flex;
    flex-direction: column;
    gap: 25px;
    width: 240px;
}

.nav-button {
    height: 54px;
    text-decoration: none;
    background: rgba(0, 242, 255, 0.05);
    border: 1px solid rgba(0, 242, 255, 0.3);
    clip-path: polygon(15% 0, 100% 0, 85% 100%, 0 100%);
    display: flex;
    justify-content: center;
    align-items: center;
    transition: all 0.3s ease;
    cursor: pointer;
}

.nav-button .btn-text {
    font-size: 18px;
    color: #00f2ff;
    letter-spacing: 2px;
}

.nav-button:hover {
    background: rgba(0, 242, 255, 0.2);
    box-shadow: 0 0 20px rgba(0, 242, 255, 0.3);
    transform: translateX(10px);
}

/* 激活状态样式 */
.router-link-active {
    background: rgba(0, 242, 255, 0.3) !important;
    border: 1px solid #00f2ff !important;
    box-shadow: 0 0 15px rgba(0, 242, 255, 0.4);
}

/* 内容框优化 */
.content-wrapper {
    flex: 1;
    background: var(--dark-bg);
    border: 1px solid rgba(0, 242, 255, 0.4);
    position: relative;
    display: flex;
    flex-direction: column;
}

.content-header {
    height: 35px;
    background: rgba(0, 242, 255, 0.1);
    border-bottom: 1px solid rgba(0, 242, 255, 0.3);
    font-size: 12px;
    display: flex;
    align-items: center;
    padding-left: 20px;
    color: #00f2ff;
    letter-spacing: 2px;
}

.status-dot {
    width: 8px;
    height: 8px;
    background: #00f2ff;
    border-radius: 50%;
    margin-right: 15px;
    box-shadow: 0 0 8px #00f2ff;
}

.scroll-area {
    flex: 1;
    padding: 40px;
    overflow-y: auto;
    /* 解决正文难看的核心：行高与字体 */
    line-height: 1.8;
    font-family: "Microsoft YaHei", sans-serif;
    scrollbar-width: none;

    /* 2. 隐藏 IE/Edge 的滚动条 */
    -ms-overflow-style: none;
    overflow-y: hidden !important;
}

/* 滚动条美化 */
.scroll-area::-webkit-scrollbar {
    width: 4px;
}
.scroll-area::-webkit-scrollbar-thumb {
    background: #00f2ff;
}

/* 动画 */
@keyframes fadeIn {
    from { opacity: 0; transform: scale(0.98); }
    to { opacity: 1; transform: scale(1); }
}
.scroll-area {
    animation: fadeIn 0.8s ease-out;
}

/* 首页底部滚动提示 */
.scroll-hint {
    margin-top: auto;
    margin-bottom: 30px;
    color: rgba(0, 242, 255, 0.6);
    font-size: 12px;
    letter-spacing: 2px;
    animation: hintBlink 2s infinite;
}

@keyframes hintBlink {
    0%, 100% { opacity: 0.4; }
    50% { opacity: 1; }
}

/* ---------- 天梯排行榜 ---------- */
.lb-en {
    margin-top: 8px;
    font-size: 14px;
    letter-spacing: 4px;
    color: rgba(0, 242, 255, 0.7);
}

.leaderboard {
    margin-top: 40px;
    width: 800px;
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.lb-row {
    display: flex;
    align-items: center;
    gap: 20px;
    padding: 10px 24px;
    background: rgba(0, 242, 255, 0.05);
    border: 1px solid rgba(0, 242, 255, 0.3);
    clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
    transition: all 0.3s ease;
}

.lb-row:hover {
    background: rgba(0, 242, 255, 0.2);
    box-shadow: 0 0 20px rgba(0, 242, 255, 0.3);
}

.lb-rank {
    width: 48px;
    text-align: center;
    font-size: 18px;
    font-weight: 700;
    color: #00f2ff;
}

.lb-nickname {
    flex: 1;
    font-size: 16px;
    color: #e0e0e0;
}

.lb-username {
    font-size: 12px;
    color: rgba(0, 242, 255, 0.6);
}

.lb-victory {
    font-size: 16px;
    font-weight: 700;
    color: #e6a23c;
}

.lb-victory em {
    font-style: normal;
    font-size: 10px;
    margin-left: 4px;
    color: rgba(230, 162, 60, 0.6);
}

/* 前三名显示范围最大 */
.lb-rank-1 {
    padding: 18px 30px;
    border-color: #ffd700;
    background: rgba(255, 215, 0, 0.08);
    box-shadow: 0 0 25px rgba(255, 215, 0, 0.25);
}
.lb-rank-1 .lb-rank { font-size: 28px; color: #ffd700; }
.lb-rank-1 .lb-nickname { font-size: 24px; color: #ffffff; }
.lb-rank-1 .lb-victory { font-size: 24px; color: #ffd700; }

.lb-rank-2 {
    padding: 15px 28px;
    border-color: #c0c0c0;
    background: rgba(192, 192, 192, 0.06);
}
.lb-rank-2 .lb-rank { font-size: 24px; color: #c0c0c0; }
.lb-rank-2 .lb-nickname { font-size: 20px; color: #ffffff; }
.lb-rank-2 .lb-victory { font-size: 20px; color: #c0c0c0; }

.lb-rank-3 {
    padding: 14px 26px;
    border-color: #cd7f32;
    background: rgba(205, 127, 50, 0.06);
}
.lb-rank-3 .lb-rank { font-size: 22px; color: #cd7f32; }
.lb-rank-3 .lb-nickname { font-size: 18px; color: #ffffff; }
.lb-rank-3 .lb-victory { font-size: 18px; color: #cd7f32; }

.lb-empty {
    text-align: center;
    padding: 40px;
    font-size: 14px;
    color: rgba(255, 255, 255, 0.5);
}
</style>
