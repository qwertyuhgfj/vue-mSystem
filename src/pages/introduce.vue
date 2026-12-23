<template>
  <div class="intro-content">
    <div class="scanline"></div>
    <section class="top-section">
      <h2 class="main-title">简介 / <span class="en">PROFILE</span></h2>
      <div class="intro-group">
        <p class="summary-text">
          本舰队长期驻守<span class="accent">鹿港</span>，护 UEE 和平，推行 <span class="accent-gold">“薪火传承”</span> 老带新计划。
        </p>
        <p class="lore-text">
          当公民跨越跳跃点进入卡斯特拉星系，尤利西斯山巅的<span class="accent-gold">纯金长颈鹿雕像</span>便是我们的信仰图腾。
        </p>
      </div>
    </section>
    <section class="values-grid">
      <div class="value-card">
        <div class="card-header"><span class="card-id">01</span> 保护 / PROTECTION</div>
        <div class="card-body">我们团结于鹿港旗帜下，严禁公屏嘲讽、堵门、欺负萌新。若有人犯我，必还击到底。</div>
      </div>
      <div class="value-card">
        <div class="card-header"><span class="card-id">02</span> 建设 / CONSTRUCTION</div>
        <div class="card-body">重视团队与战斗力。鼓励传帮带与无偿帮扶，视战友之情高于一切，严禁 RMT 与外挂。</div>
      </div>
      <div class="value-card">
        <div class="card-header"><span class="card-id">03</span> 协作 / COOPERATION</div>
        <div class="card-body">深知协作之力。败绩是勋章，低谷藏锋芒；踏上取经路，比抵达灵山更重要。</div>
      </div>
      <div class="value-card">
        <div class="card-header"><span class="card-id">04</span> 专业 / PROFESSIONAL</div>
        <div class="card-body">无论何种职业，均需具备专业能力。不定期设立战斗、打捞、摄影等活动。</div>
      </div>
    </section>
  </div>
</template>
<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&display=swap');
.terminal-container {
  width: 950px;
  height: 620px;
  background-color: rgba(0, 20, 22, 0.85);
  background-image: radial-gradient(rgba(0, 242, 255, 0.15) 1px, transparent 0);
  background-size: 30px 30px;
  border: 1px solid rgba(0, 242, 255, 0.4);
  position: relative;
  overflow: hidden;
  clip-path: polygon(0 0, 97% 0, 100% 3%, 100% 100%, 3% 100%, 0 97%);
  box-shadow: inset 0 0 30px rgba(0, 242, 255, 0.1);
  display: flex;
  flex-direction: column;
}
/* 扫描线效果：让界面动起来 */
.scanline {
  position: absolute;
  top: 0px; left: 25px; width: 95%; height: 2px;
  background: linear-gradient(
    90deg, 
    transparent 0, 
    rgba(0, 242, 255, 0.6) 50%, 
    transparent 100%
  );
  filter: drop-shadow(0 0 10px rgba(0, 242, 255, 1));
  animation: scan 9s linear infinite;
  z-index: 5;
}

@keyframes scan {
    /* 0% 到 44.4% 是真实的 4秒 动画时间 */
    0% {
        top: 10%;
        opacity: 0;
    }
    5% {
        opacity: 1; /* 快速现身 */
    }
    39% {
        opacity: 1; /* 保持可见 */
    }
    44.4% {
        top: 95%;  /* 到达底部 */
        opacity: 0; /* 彻底隐身 */
    }
    
    /* 44.4% 到 100% 是剩下的 5秒 等待时间 */
    /* 这段时间由于没有定义新的 top 和 opacity，它会停留在底部并保持透明 */
    100% {
        top: 110%;
        opacity: 0;
    }
}

.terminal-header {
  height: 40px;
  background: rgba(0, 242, 255, 0.1);
  display: flex;
  align-items: center;
  padding: 0 20px;
  border-bottom: 1px solid rgba(0, 242, 255, 0.3);
}

.version-tag {
  margin-left: auto;
  font-family: 'Orbitron', sans-serif;
  font-size: 10px;
  color: rgba(0, 242, 255, 0.5);
}

.content-scroll-box {
  padding: 30px 40px;
  overflow-y: auto;
  flex: 1;
}

.main-title {
  font-family: 'Orbitron', "Microsoft YaHei", sans-serif;
  font-size: 32px;
  color: #fff;
  margin-bottom: 20px;
  letter-spacing: 2px;
}

.intro-group {
  border-left: 3px solid #00f2ff;
  padding-left: 20px;
  margin-bottom: 40px;
}

.summary-text { font-size: 19px; color: #fff; line-height: 1.6; margin-bottom: 10px; }
.lore-text { font-size: 16px; color: #b0b0b0; }

/* 核心矩阵：解决“密密麻麻”的关键 */
.values-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.value-card {
  background: rgba(0, 242, 255, 0.05);
  border: 1px solid rgba(0, 242, 255, 0.2);
  padding: 20px;
  transition: all 0.3s;
}

.value-card:hover {
  background: rgba(0, 242, 255, 0.1);
  border-color: rgba(0, 242, 255, 0.8);
  transform: translateY(-2px);
}

.card-header {
  font-family: 'Orbitron', sans-serif;
  color: #00f2ff;
  font-size: 16px;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
}

.card-id {
  font-size: 10px;
  background: #00f2ff;
  color: #000;
  padding: 0 4px;
  margin-right: 10px;
}

.card-body {
  font-size: 14px;
  line-height: 1.6;
  color: #c8c8c8;
  text-align: justify;
}

.accent { color: #00f2ff; font-weight: bold; }
.accent-gold { color: #ffd700; text-shadow: 0 0 10px rgba(255, 215, 0, 0.3); }

.terminal-footer { margin-top: 40px; }
.footer-line { height: 1px; background: linear-gradient(90deg, #00f2ff, transparent); margin-bottom: 10px; }
.date-stamp { font-family: 'Orbitron', sans-serif; font-size: 12px; color: rgba(255, 255, 255, 0.3); text-align: right; }

/* 滚动条美化 */
.content-scroll-box::-webkit-scrollbar { width: 4px; }
.content-scroll-box::-webkit-scrollbar-thumb { background: #00f2ff; }
</style>