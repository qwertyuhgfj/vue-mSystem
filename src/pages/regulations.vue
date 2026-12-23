<template>
  <div>
    <div>
      <span class="icon">⚠</span> 鹿港 · 舰队规章制度
    </div>
    <ul class="rules-list">
      <li><span class="num">01</span> 必须将“鹿港”设为主舰队，而非次舰队。</li>
      <li><span class="num">02</span> 禁止辱骂群友，成年人有话好好说。违者首次禁言，二次移出。</li>
      <li><span class="num">03</span> 严禁 RMT（现实货币交易）。维护游戏生态，缺 aUEC 可向教官申领。</li>
      <li><span class="num">04</span> 严禁使用外挂。逻辑同上。</li>
      <li><span class="num">05</span> 合法合规游玩。禁止堵机库、堵星门、公屏嘲讽等损人不利己行为。</li>
      <li><span class="num">06</span> 鼓励无偿帮扶。坚决抵制现实货币交易，违者直接送走。</li>
    </ul>
    <div class="rules-footer">GIRAFFE HARBOR - FLEET COMMAND</div>
  </div>
</template>
<script>
export default {
  name: 'Regulations'
}
</script>
<style scoped>
.rules-footer {
    margin-top: 30px;
    font-family: 'Orbitron', sans-serif;
    font-size: 12px;
    opacity: 0.5;
    text-align: right;
    letter-spacing: 2px;
}
.num {
    display: inline-block; 
    width: 24px;          
    text-align: center;
    color: #00f2ff;
    font-weight: bold;
    font-size: 14px;
    border: 1px solid #00f2ff;
    padding: 2px 5px;
    border-radius: 2px;
}
.rules-list {
    list-style: none;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 15px;
}

.rules-list li {
    line-height: 1.6;
    display: flex;
    align-items: flex-start;
    gap: 15px;
    padding: 10px;
}
.rules-list li:hover {
    background: rgba(0, 242, 255, 0.1); 
}
.icon {
    font-size: 30px;
    color: #ff0000;
}
</style>






