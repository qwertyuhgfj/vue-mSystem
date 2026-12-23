<template>
    <div class = "bgd"></div>
    <video class="bg-video" autoplay muted loop>
      <source src="https://robertsspaceindustries.com//media/b3vyif31srh1er/webm_1280/SC-Hero-Nologo.webm#t=1.448509" type="video/mp4">
    </video>
    <div class="recruitment-page">
      <div class="bg-overlay"></div>
      <div class="join-content">
        <header class="join-header">
          <div class="logo-group">
            <div class="logo-placeholder">GIRAFFE HARBOR</div>
          </div>
          <h1 class="main-slogan">加入鹿港舰队 · 开启星际征程</h1>
          <p class="location-text">驻扎星系：CASTRA II - 尤利西斯山 - 长颈鹿港</p>
        </header>
        <div class="info-grid">
          <section class="info-box academy-section">
            <h2 class="box-title">鹿港新人招募</h2>
            <ul class="info-list">
              <li><span class="tag">招募对象</span> 有意愿加入的所有玩家</li>
              <li><span class="tag gold">启动资金</span> <strong>1000万</strong> aUEC 奖励(有邀请码的玩家根据市场只多不少)</li>
              <li><span class="tag">教学体系</span>老玩家带新玩家【一对一】：
                <div class="sub-list">· 基础操作 / · 海盗潮军训 / · 实战对抗</div>
              </li>
              <li><span class="tag">入舰要求</span>课程结束【获邀】加入/kook经常组队游玩【获邀】加入</li>
            </ul>
          </section>
  
          <section class="info-box fleet-section">
            <h2 class="box-title">鹿港舰队配置</h2>
            <ul class="info-list">
              <li><span class="tag">现役成员</span> 60人</li>
              <li><span class="tag">旗舰配置</span> 
                <div class="ship-grid">
                  <span>伊德里斯 x7</span>
                  <span>标枪级 x3</span>
                  <span>北极星/英仙座 (N架)</span>
                </div>
              </li>
              <li><span class="tag">战斗力</span> 体系清晰 / 协作紧密 / 委员会轮值</li>
            </ul>
          </section>
        </div>
  
        <div class="values-bar">
          <span>保护</span> | <span>建设</span> | <span>协作</span> | <span>专业</span>
        </div>
  
        <footer class="join-footer">
          <div class="contact-info">
            <span class="qq-tag">QQ群：991650556</span>
            <div class="social-icons">
              <span>B站/抖音：鹿港舰队官方账号</span>
            </div>
          </div>
          
          <button class="apply-btn" @click="alterIsOpen">
            <span class="btn-text">立即建立联系</span>
          </button>
        </footer>
      </div>
      <div v-if="isQQGroup" class="join-content">
      <div class="join-content">
        <header class="join-header">
          <div class="logo-group">
            <div class="logo-placeholder">GIRAFFE HARBOR</div>
          </div>
          <h1 class="main-slogan">加入鹿港舰队 · 开启星际征程</h1>
          <p >群号</p>
        </header>
      </div>
    </div>
    </div>
  </template>
<script setup lang="ts">
import { ref } from 'vue'; 
let isQQGroup = ref(false);
 const alterIsOpen = () => {
    isQQGroup.value = true;
    const qqUrl = "https://qm.qq.com/cgi-bin/qm/qr?k=Z-nOCYrji2m9Ps5UpdFm61Rv0Cm9eTZf&jump_from=webapi&authKey=Jy14LVMHu+UaiNUWzUZwO+a6pnS0oZtuCGC0Z46dOafQ66zjFX5xQkNSXk7qCyyX";
    window.location.href = qqUrl;
    console.log("joinQQGroup调用");
};

  </script>
  
  <style scoped>
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700&display=swap');
  .bg-video {
    position: fixed;
    top: 0;
    left: 0;
    object-fit: cover;
    width: 100%;
    height: 100%;
    z-index: -2;
    filter: brightness(0.4);
  }
  
  .recruitment-page {
    position: relative;
    min-height: 100vh;
    background-color: #000c0e;
    background-color: transparent;
    color: #c8c8c8;
    padding: 40px;
    overflow: hidden;
    font-family: "Microsoft YaHei", sans-serif;
  }
  .bgd{
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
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
  .join-content {
    position: relative;
    max-width: 1000px;
    margin: 0 auto;
    animation: fadeIn 1.5s ease-out;
  }
  
  /* 2. 标题样式 */
  .main-slogan {
    font-size: 42px;
    color: #fff;
    text-align: center;
    text-shadow: 0 0 20px rgba(0, 242, 255, 0.6);
    letter-spacing: 4px;
  }
  
  .location-text {
    text-align: center;
    color: #00f2ff;
    font-family: 'Orbitron', sans-serif;
    font-size: 14px;
    opacity: 0.8;
  }
  
  /* 3. 网格布局与盒子 */
  .info-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 30px;
    margin-top: 50px;
  }
  
  .info-box {
    background: rgba(0, 40, 45, 0.4);
    border: 1px solid rgba(0, 242, 255, 0.2);
    padding: 30px;
    /* 科技感切角 */
    clip-path: polygon(0 0, 100% 0, 100% 90%, 95% 100%, 0 100%);
  }
  
  .box-title {
    color: #00f2ff;
    border-left: 4px solid #00f2ff;
    padding-left: 15px;
    margin-bottom: 25px;
    font-size: 22px;
  }
  
  .info-list { list-style: none; padding: 0; }
  .info-list li { margin-bottom: 20px; line-height: 1.6; }
  
  .tag {
    display: inline-block;
    padding: 2px 8px;
    background: rgba(0, 242, 255, 0.1);
    border: 1px solid #00f2ff;
    font-size: 12px;
    margin-right: 10px;
    color: #00f2ff;
  }
  
  .tag.gold { border-color: #ffd700; color: #ffd700; background: rgba(255, 215, 0, 0.1); }
  
  /* 4. 价值观栏 */
  .values-bar {
    text-align: center;
    margin: 40px 0;
    font-size: 24px;
    letter-spacing: 15px;
    color: rgba(255, 255, 255, 0.7);
    font-weight: bold;
  }
  
  /* 5. 底部按钮与描边（使用你钻研的 mask 方案） */
  .apply-btn {
    position: relative;
    width: 280px;
    height: 60px;
    background: rgba(0, 242, 255, 0.2);
    border: none;
    cursor: pointer;
    clip-path: polygon(10% 0, 100% 0, 90% 100%, 0 100%);
    margin: 20px auto;
    display: block;
  }
  
  .apply-btn::before {
    content: "";
    position: absolute;
    inset: 0;
    padding: 2px;
    background: #00f2ff;
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    clip-path: polygon(10% 0, 100% 0, 90% 100%, 0 100%);
  }
  
  .btn-text {
    color: #00f2ff;
    font-size: 20px;
    font-weight: bold;
    letter-spacing: 2px;
  }
  
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  </style>