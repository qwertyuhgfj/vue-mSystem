// stores/user.ts
import { defineStore } from 'pinia';
import { ref } from 'vue';
import { jwtDecode } from 'jwt-decode';
import axios from 'axios';
export const useUserStore = defineStore('user', () => {
  const isLoggedIn = ref(false);

  // 核心校验函数
  const checkToken = () => {
    const token = localStorage.getItem('Harbor');
    console.log(token);
    
    if (!token) {
      isLoggedIn.value = false;
      return false;
    }

    try {
      // 1. 解析 Token
      const decoded: any = jwtDecode(token);
      
      // 2. 检查是否过期 (exp 是秒，Date.now() 是毫秒)
      const currentTime = Date.now() / 1000;
      if (decoded.exp < currentTime) {
        console.warn("通行证已过期");
        logout(); // 自动清理
        return false;
      }else{
        axios.post("http://localhost:8080/token",token).then(res=>{
            if(res.data.code=="200"){
                console.log("token 验证成功");
            }else{
                console.log("登录失败");
                logout();
            }
        })
      }

      // 3. 结构校验通过
      isLoggedIn.value = true;
      return true;
    } catch (error) {
      console.error("通行证格式非法");
      logout();
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('Harbor');
    isLoggedIn.value = false;
  };

  return { isLoggedIn, checkToken, logout };
});