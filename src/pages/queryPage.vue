<template>
    <div class="recruitment-page">
        <div class="bg-overlay">
            <div class="container">
                <span class="title">星际公民ID查询</span>
                <div class="search-box">
                    <div class="input-box">
                        <input class="input" type="text" placeholder="请输入星际公民ID" v-model="id">
                        <button @click="search" class="search-btn">查询</button>
                    </div>
                </div>
                <div v-if="isSearch" class="result-box">
                    <img :src="result.photoPath" class="photo" v-if="isSearch" />
                    <div class="username">个人资料</div>
                    <div class="photoBgd"></div>
                    <div class="moniker">ID:{{ result.moniker }}</div>
                    <div class="handle">Handle:{{ result.username }}</div>
                    <div class="enlisted">注册时间:{{ result.enlisted }}</div>
                    <div class="location">位置:{{ result.location }}</div>
                    <div class="org">组织</div>
                    <div class="partition"></div>
                    <div class="orgName">组织:{{ result.orgName }}</div>
                    <div class="position">职位:{{ result.position }}</div>
                    <img class="orgPhoto" :src="result.orgPhotoPath" v-if="isSearch"></img>
                </div>
                <div class="nullUser" v-if="isNotUser">未找到玩家</div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { ref , watch} from 'vue'
import axios from 'axios'
import type { gameUser } from '../interfaces/interfaces'
const id = ref('')
let isSearch = ref(false)
let isPhoto = ref(false)
let isNotUser = ref(false)
let result:gameUser = {username:'user',moniker:'user',photoPath:'',enlisted:'',location:'',orgName:'',orgPhotoPath:'',position:''}
let orgPhoto = ref('')
watch(isNotUser, (newValue) => {
  if (newValue === true) {
    // 4000 毫秒（4秒）后执行
    setTimeout(() => {
      isNotUser.value = false
      console.log('系统检测：状态已重置为 User')
    }, 4000)
  }
})
const search =()=>{
    if(id.value!==null && id.value!=='') {
        console.log("开始查询",`${import.meta.env.VITE_GAME_USER_QUERY_API}/id/${id.value}`)
        axios.get(`${import.meta.env.VITE_GAME_USER_QUERY_API}/id/${id.value}`).then(res=>{
            result = res.data
            console.log("返回数据",result)
            id.value = ''
            isNotUser.value = false
            isSearch.value = true
            isPhoto.value = true
            if(result.moniker==null || result.moniker==''){
                isPhoto.value = false
                isSearch.value = false
                isNotUser.value = true
            }
        }) 
    }else{
        console.log("null",id.value)
    }
    console.log(id)
}

</script>
<style scoped>
    @keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
    
}
@keyframes showAndHide {
  0%   { opacity: 0; transform: translateY(20px); }
  30%  { opacity: 1; transform: translateY(0); }    /* 1.5s 处淡入完成 */
  70%  { opacity: 1; }                              /* 停留一段时间 */
  100% { opacity: 0; transform: translateY(-20px); } /* 最终淡出 */
}
  .recruitment-page {
    position: relative;
    min-height: 100vh;
    background-color: #000c0e;
    color: #c8c8c8;
    padding: 40px;
    overflow: hidden;
    min-width: 1120px;
    /* font-family: "Microsoft YaHei", sans-serif; */
  }
  
  /* 1. 点阵背景 */
  .bg-overlay {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(0, 242, 255, 0.1) 1px, transparent 0);
    background-size: 30px 30px;
    background-image: 
        /* 第一层：点阵 */
        radial-gradient(rgba(0, 242, 255, 0.15) 1px, transparent 0),
        /* 第二层：非常淡的水平扫描线（可选） */
        linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%),
        linear-gradient(90deg, rgba(255, 0, 0, 0.03), rgba(0, 255, 0, 0.01), rgba(0, 0, 255, 0.03));
    background-size: 40px 40px, 100% 4px, 100% 100%;
    background-attachment: fixed;
  }
  .title {
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 42px;
    margin-top: 50px;
    color: #fff;
    text-align: center;
    text-shadow: 0 0 20px rgba(0, 242, 255, 0.6);
    letter-spacing: 4px;
  }
  .search-box{
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .input{
    width: 200px;
    height: 18px;
    background-color: rgba(0, 40, 45, 0.4);
    outline: none;
    color: #00f2ff;
    padding: 10px 15px;
    border:1px solid #00f2ff ;
  }
  .search-btn {
  background: rgba(0, 242, 255, 0.2);
  border: 1px solid #00f2ff;
  color: #00f2ff;
  padding: 10px 20px;
  cursor: pointer;
  height: 40px;
  margin-left: 10px;
  /* 复用你之前的切角风格 */
}
.input-box{
    display: flex;
    margin-top: 30px;

}
.container{
    width: 100%;
    height: 90vh;
    display: flex;
    align-items: center;
    flex-direction: column;
}
.result-box{
    /* font-family: 'Orbitron', sans-serif;  */
    font-weight: 600;
    display: flex;
    position: relative;
    margin-top: 20px;
    background-color: rgba(0, 40, 45, 0.4);
    border:1px solid #00f2ff ;
    width: 800px;
    height: 300px;
    margin-top: 60px;
    animation: fadeIn 1.5s ease-in-out;
    
}
.photo{
    position: absolute;
    top: 40px;
    left: 20px;
    width: 100px;
    height: 100px;
    object-fit: cover;
    border:1px solid #00f2ff;
    background-color: #000c0e;
}
.username{
    position: absolute;
    top: 20px;
    left: 150px;   
    font-size: 30px;
    color: #00f2ff;
    text-shadow: 0 0 30px rgba(0, 242, 255, 0.6);
    letter-spacing: 4px;
    border :2px solid #00f2ff;
    width: 160px;
    height: 40px;
    text-align: center;
}
.handle{
    position: absolute;
    top: 80px;
    left: 150px;   

}
.moniker{
    position: absolute;
    top: 110px;
    left: 150px;   
}
.enlisted{
    position: absolute;
    top: 140px;
    left: 150px;   
}
.location{
    position: absolute;
    top: 170px;
    left: 150px;   
}

.orgName{
    position: absolute;
    top: 80px;
    left:  600px;   
}
.position{
    position: absolute;
    top: 150px;
    left:  600px;   
}
.orgPhoto{
    width: 100px;
    height: 100px;
    position: absolute;
    top: 80px;
    left: 450px;
    object-fit: cover
}
.partition{
    position: absolute;
    top: 25px;
    left: 400px;
    width: 1px;
    height: 250px;
    background-color: #00f2ff;
}
.org{
    position: absolute;
    top: 20px;
    left: 450px;
    font-size: 30px;
    color: #00f2ff;
    text-shadow: 0 0 30px rgba(0, 242, 255, 0.6);
    letter-spacing: 4px;
    border :2px solid #00f2ff;
    width: 100px;
    height: 40px;
    text-align: center;
}
.nullUser{
    font-size: 80px;
    color: #ffffff;
    text-shadow: 0 0 30px rgba(0, 242, 255, 0.6);
    letter-spacing: 4px;
    text-align: center;
    margin-top: 40px;
    width: 800px;
    animation: showAndHide 4s ease-in-out forwards;
      
}


  
</style>