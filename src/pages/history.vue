<template>
  <div class="history-content">
    <div class="section-title">
      <h2 class="main-title">历史档案 / <span class="en">CHRONICLES</span></h2>
      <div class="glow-line"></div>
    </div>

    <section class="history-section">
      <div class="time-tag">ORIGIN</div>
      <p class="text">
        在浩瀚星海之中，本舰队长期扎根于<span class="accent">长颈鹿港</span>，始终为 <strong>UEE</strong> 的和平稳定筑牢防线。我们秉持热爱和平的理念，积极推行 <span class="accent-gold">“薪火传承”</span> 计划，致力于构建老带新的成长体系。
      </p>
    </section>

    <section class="history-section">
      <div class="time-tag">GEOGRAPHY</div>
      <p class="text">
        说起长颈鹿港的渊源，当公民驾驶星舰突破派罗星系与卡斯特拉星系间的跳跃点，踏入广袤无垠的卡斯特拉星系，目光总会被卡斯特拉 II 行星上巍峨的尤利西斯山所吸引。
      </p>
      <p class="text">
        山顶之上，谢尔曼城拔地而起，城中有一座独立港口 —— <strong>长颈鹿港</strong>。港口中央，一座高大恢弘的<span class="accent-gold">长颈鹿雕像</span>直指苍穹，栩栩如生的造型仿佛随时能踏碎虚空。
      </p>
    </section>

    <div class="data-footer">
      <span class="scan-code">RE-0482 // SECTOR_CASTRA</span>
      <span class="timestamp">RECORD UPDATED: 2954.01.27</span>
    </div>
  </div>
</template>

<style scoped>
/* 核心：去掉 intro-box 的宽度、边框、背景和居中，让它撑满父容器 */
.history-content {
  width: 800px;
  padding: 0%; /* 留一点内边距即可 */
  animation: fadeIn 0.8s ease-out;
}

.section-title {
  margin-bottom: 30px;
}

.main-title {
  font-family: 'Orbitron', "Microsoft YaHei", sans-serif;
  font-size: 28px;
  color: #ffffff;
  margin: 0;
  letter-spacing: 2px;
}

.main-title .en {
  font-size: 16px;
  color: rgba(0, 242, 255, 0.5);
  margin-left: 10px;
}

.glow-line {
  height: 1px;
  background: linear-gradient(90deg, #00f2ff, transparent);
  margin-top: 10px;
  width: 100%;
}

/* 历史区块样式 */
.history-section {
  margin-bottom: 15px;
  border-left: 2px solid rgba(0, 242, 255, 0.2);
  padding-left: 20px;
}

.time-tag {
  font-family: 'Orbitron', sans-serif;
  font-size: 12px;
  color: #00f2ff;
  background: rgba(0, 242, 255, 0.1);
  display: inline-block;
  padding: 2px 8px;
  margin-bottom: 15px;
  border: 1px solid rgba(0, 242, 255, 0.3);
}

.text {
  font-size: 17px;
  color: #c8c8c8;
  line-height: 1.8;
  text-align: justify;
  margin-bottom: 10px;
  /* 去掉 text-indent: 2em，改用块状布局更科幻 */
}

.accent { color: #00f2ff; font-weight: bold; }
.accent-gold { color: #ffd700; text-shadow: 0 0 10px rgba(255, 215, 0, 0.3); }

strong { color: #00f2ff; }

/* 底部修饰 */
.data-footer {
  margin-top: 30px;
  display: flex;
  justify-content: space-between;
  font-family: 'Orbitron', sans-serif;
  font-size: 10px;
  color: rgba(255, 255, 255, 0.2);
  border-top: 1px dashed rgba(255, 255, 255, 0.1);
  padding-top: 15px;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(15px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>