<template>
    <div class="trading-container">
      <div class="header">
        <h2>GIRAFFE HARBOR 交易大厅 / TRADING HALL</h2>
         <div class="header-actions">
           <span class="total-counts">总交易数: {{ totalItems }}</span>
           <button class="btn-publish" @click="openAddDialog">发布新交易</button>
         </div>
      </div>
  
       <div class="top-section">
         <input type="text" class="search-input" placeholder="输入关键字或金额..." v-model="searchKeyword" @input="updateForm" />
       </div>
  
      <table class="trading-table">
        <thead>
          <tr>
            <th>发布者</th>
            <th>交易金额</th>
            <th>详细说明</th>
            <th>联系方式</th>
            <th>管理操作</th>
          </tr>
        </thead>
        <tbody>
           <tr v-for="post in tradingPosts" :key="post.id">
            <td class="publisher">{{ post.publisher }}</td>
            <td class="amount">{{ post.amount }} CP</td>
            <td class="content">{{ post.content }}</td>
            <td class="content">{{ post.contact }}</td>
            <td>
               <button v-if="useStore.username === post.publisher" class="btn-edit-action" @click="openEditDialog(post)">修改</button>
               <button v-if="useStore.username === post.publisher" class="btn-delete-action" @click="handleDelete(post.id)">删除</button>
            </td>
          </tr>
           <tr v-if="tradingPosts.length === 0">
            <td colspan="5" class="empty-text">当前没有交易记录</td>
          </tr>
        </tbody>
      </table>
  
      <div class="pagination">
        <button :disabled="currentPage === 1" @click="changePage(currentPage - 1)">上一页</button>
        <span>第 {{ currentPage }} 页 / 共 {{ totalPages }} 页</span>
        <button :disabled="currentPage === totalPages || totalPages === 0" @click="changePage(currentPage + 1)">下一页</button>
      </div>
  
      <div v-if="dialogVisible" class="modal-overlay">
        <div class="modal-content">
          <h3>{{ isEdit ? '修改交易贴 / EDIT TRADE' : '发布交易贴 / POST NEW TRADE' }}</h3>
          
          <div class="form-group">
            <label>发布者:</label>
             <input v-model="formState.publisher" type="text" disabled class="disabled-input"/>
          </div>
          
           <div class="form-group">
             <label class="amount-label">金额:</label>
              <input v-model="formState.amount" type="number" placeholder="输入金额" class="amount-input"/>
              <span class="field-error" v-if="formErrors.amount">{{ formErrors.amount }}</span>
           </div>
           
           <div class="form-group">
             <label>联系方式:</label>
              <input v-model="formState.contact" type="text" placeholder="邮箱或通讯频道" />
              <span class="field-error" v-if="formErrors.contact">{{ formErrors.contact }}</span>
           </div>
           
           <div class="form-group">
             <label>详细说明:</label>
              <textarea v-model="formState.content" rows="4" placeholder="描述你的交易需求..."></textarea>
           </div>
  
          <div class="modal-actions">
            <button class="btn-cancel" @click="closeDialog">取消</button>
            <button class="btn-submit" @click="submitForm">确认提交</button>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { useCounterStore } from '../stores/counter.js';
 import axios from 'axios';
   import { ref, computed, onMounted } from 'vue';
   
   // 分页状态
  const currentPage = ref(1);
   const pageSize = ref(12);
  
  // 弹窗与表单状态
   const dialogVisible = ref(false);
   const isEdit = ref(false);
   const searchKeyword = ref('');
   const tradingPosts = ref([]);
   const formState = ref({});
   const formErrors = ref({});
   const useStore = useCounterStore();

   
   const totalItems = ref(0);
   const pageSizeDto = {
     pageNum: 1,
     pageSize: 20 
   };
  const getAuthHeaders = () => {
    const token = localStorage.getItem('Harbor');
    return token ? { 'Authorization': `Bearer ${token}` } : {};
  };
   async function updateForm() {
     try {
       const res = await axios.post(
       //查询
         `${import.meta.env.VITE_GAME_USER_QUERY_API}/queryAllTransaction`, 
         { pageNum: currentPage.value, pageSize: pageSize.value, keyword: searchKeyword.value }, 
         { headers: getAuthHeaders() }
       );
       console.log("鹿港指挥部收到原始回传:", res.data);
     
       if (res.data.code === 200) {
         tradingPosts.value = res.data.data.list; 
         totalItems.value = res.data.data.total || 0;
         console.log("成功解析列表数据:", tradingPosts.value);
       } else {
         console.error("后端报错:", res.data.message);
       }
     
     } catch (error) {
       console.error("通信塔连接失败:", error);
     }
   }

   // --- 2. 计算属性 (处理分页) ---
   const totalPages = computed(() => Math.ceil(totalItems.value / pageSize.value));
  
  // --- 3. 核心业务逻辑 ---
   // 切换页码
   const changePage = async (page) => {
     if (page >= 1 && page <= totalPages.value) {
       currentPage.value = page;
       await updateForm();
     }
   };
  
   // 打开新增弹窗
   const openAddDialog = () => {
     isEdit.value = false;
     formState.value = {
       publisher: localStorage.getItem('HarborUser'),
     };
     formErrors.value = {};
     dialogVisible.value = true;
   };
  
   // 打开编辑弹窗
    const openEditDialog = (post) => {
      isEdit.value = true;
      formState.value = { ...post };
      formErrors.value = {};
      dialogVisible.value = true;
    };
  
   // 关闭弹窗
   const closeDialog = () => {
     dialogVisible.value = false;
     formState.value = {};
     formErrors.value = {};
   };
  
    // 提交表单 (合并了新增和修改逻辑)
    const submitForm = async () => {
      formErrors.value = {};

      if (!formState.value.amount) {
        formErrors.value.amount = '请输入交易金额';
      }
      if (!formState.value.contact) {
        formErrors.value.contact = '请输入联系方式';
      }

      if (formErrors.value.amount || formErrors.value.contact) {
        return;
      }
      formState.value.publisher = localStorage.getItem('HarborUser');

      try {
        if (isEdit.value) {
          const res = await axios.post(`${import.meta.env.VITE_GAME_USER_QUERY_API}/updatetransaction`, formState.value, { headers: getAuthHeaders() });
          if (res.data.code === 200) {
            alert('修改成功！');
          } else {
            alert('修改失败: ' + res.data.message);
          }
        } else {
          const res = await axios.post(`${import.meta.env.VITE_GAME_USER_QUERY_API}/addnewtransaction`, formState.value, { headers: getAuthHeaders() });
          if (res.data.code === 200) {
            alert('发布成功！');
          } else {
            alert('发布失败: ' + res.data.message);
          }
        }
        await updateForm();
        closeDialog();
      } catch (error) {
        console.error("提交失败:", error);
        alert('系统错误，请稍后再试');
      }
    };
        // 删除贴子
   const handleDelete = async (id) => {
     if (confirm('指挥部提示：确定要删除这条交易记录吗？')) {
       try {
         const res = await axios.post('${import.meta.env.VITE_GAME_USER_QUERY_API}/deletetransaction', { id }, { headers: getAuthHeaders() });
         if (res.data.code === 200) {
           alert('删除成功！');
           await updateForm();
           
           // 如果当前页删空了，自动跳回上一页
           if (tradingPosts.value.length === 0 && currentPage.value > 1) {
             currentPage.value--;
             await updateForm();
           }
         } else {
           alert('删除失败: ' + res.data.message);
         }
       } catch (error) {
         console.error("删除失败:", error);
         alert('系统错误，请稍后再试');
       }
     }
   };
  onMounted(() => {
    updateForm()
});
  </script>
  
  <style scoped>
  /* 基础样式与布局：全面的赛博朋克深色 */
  .trading-container {
    min-width: 1160px;
    min-height: 90vh;
    margin: 0 auto;
    padding: 20px;
    /* 科技感等宽字体 */
    font-family: 'Courier New', Courier, monospace; 
    /* 深蓝绿色背景，加上微妙的网格纹理 */
    background-color: #000c0e;
    background-image: 
        /* 第一层：点阵 */
        radial-gradient(rgba(0, 242, 255, 0.15) 1px, transparent 0),
        /* 第二层：非常淡的水平扫描线（可选） */
        linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%),
        linear-gradient(90deg, rgba(255, 0, 0, 0.03), rgba(0, 255, 0, 0.01), rgba(0, 0, 255, 0.03));
    
    background-size: 40px 40px, 100% 4px, 100% 100%;
    /* 基础文本颜色 */
    color: #d1d1d1;
  }
  
  .header {
    display: flex;
    margin-right:10%;
    margin-left:10%;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
  }
  
  /* 霓虹发光标题 */
  .header h2 {
    color: #fff;
    text-shadow: 0 0 10px #00ffff, 0 0 20px #00ffff;
  }
  
  .header-actions {
    display: flex;
    align-items: center;
    gap: 15px;
  }
  
  .total-counts {
    color: #6c7d81;
  }
  
  /* 顶部分区：搜索框 */
  .top-section {
    margin-right:10%;
    margin-left:10%;
    margin-bottom: 20px;
  }
  
  .search-input {
    width: 250px;
    padding: 8px;
    /* 深色输入框，霓虹边框 */
    background-color: #0f2b34;
    border: 1px solid #113a47;
    border-radius: 4px;
    color: #d1d1d1;
  }
  
  .search-input:focus {
    outline: none;
    border-color: #00ffff;
    box-shadow: 0 0 5px #00ffff;
  }
  
  /* 表格样式：深色 grid */
  .trading-table {
    margin-right:10%;
    margin-left:10%;
    width: 80%;
    border-collapse: collapse;
    margin-bottom: 20px;
    border: 1px solid #113a47; 
    
  }
  
  .trading-table th, .trading-table td {
    border: 1px solid #113a47;
    padding: 12px;
    text-align: left;
  }
  
  /* 表头：深色背景，灰色文本 */
  .trading-table th {
    background: rgba(0, 242, 255, 0.1);
    padding: 15px;
    font-size: 14px;
    color: #00f2ff;
    text-transform: uppercase;
  }
  
  .publisher {
    font-weight: bold;
    color: #d1d1d1;
  }
  
  /* 金额栏：霓虹金黄色文本 */
  .amount {
    color: #e6a23c;
    font-weight: bold;
    text-shadow: 0 0 5px #e6a23c;
  }
  
  .content {
    max-width: 300px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    color: #d1d1d1;
  }
  
  .empty-text {
    text-align: center;
    color: #6c7d81;
  }
  
  /* 按钮基础样式：深色背景，霓虹文字 */
  button {
    padding: 8px 16px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    margin-right: 8px;
    transition: all 0.2s;
    background-color: #0f2b34;
    color: #00ffff;
    font-family: 'Courier New', Courier, monospace; 
  }
  
  button:hover {
    opacity: 1;
    background-color: #113a47;
    box-shadow: 0 0 5px #00ffff;
  }
  
  button:disabled {
    cursor: not-allowed;
    opacity: 0.5;
    box-shadow: none;
  }
  
  /* 特定按钮样式 */
  .btn-publish {
    background-color: transparent;
    color: #00ffff;
    text-shadow: 0 0 5px #00ffff;
    border: none;
    border-radius: 0;
  }
  
  /* 管理操作按钮 */
  .btn-edit-action, .btn-delete-action {
    background-color: transparent;
    color: #00ffff;
    border: none;
    border-radius: 0;
  }
  
  .btn-edit-action:hover, .btn-delete-action:hover {
    background-color: transparent;
    box-shadow: none;
    text-shadow: 0 0 5px #00ffff;
  }
  
  /* 分页控件：深色 grid 风格 */
  .pagination {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 15px;
  }
  
  .pagination button {
    background-color: #0f2b34;
    border: 1px solid #113a47;
    color: #00ffff;
  }
  
  /* 弹窗遮罩层：更深，更透明 */
  .modal-overlay {
    position: fixed;
    top: 0; left: 0; width: 100%; height: 100%;
    background-color: rgba(0, 0, 0, 0.7);
    display: flex;
    justify-content: center;
    align-items: center;
  }
  
  /* 弹窗内容区：深色背景，霓虹蓝绿边框 */
  .modal-content {
    background: #0b1f26;
    padding: 30px;
    border-radius: 8px;
    width: 400px;
    box-shadow: 0 0 15px rgba(0,255,255,0.3);
    border: 2px solid #00ffff;
  }
  
  /* 弹窗标题：霓虹发光 */
  .modal-content h3 {
    color: #fff;
    text-shadow: 0 0 10px #00ffff;
    margin-top: 0;
  }
  
  .form-group {
    margin-bottom: 15px;
    display: flex;
    flex-direction: column;
  }
  
  .form-group label {
    margin-bottom: 5px;
    font-weight: bold;
    color: #6c7d81;
  }
  
  /* 弹窗输入框：深色背景，高对比度边框 */
  .form-group input, .form-group textarea {
    padding: 8px;
    background-color: #0f2b34;
    border: 1px solid #113a47;
    border-radius: 4px;
    color: #d1d1d1;
  }
  
  .form-group input:focus, .form-group textarea:focus {
    outline: none;
    border-color: #00ffff;
  }
  
  /* 禁用输入框状态 */
  .disabled-input {
    color: #6c7d81;
    background-color: transparent;
    border-color: transparent;
  }
  
  /* 金额栏输入框标签和数字颜色 */
  .amount-label {
    color: #e6a23c;
  }
  
   .amount-input {
     border-color: #e6a23c;
     color: #e6a23c;
     font-weight: bold;
   }

   .field-error {
     color: #ff4444;
     font-size: 12px;
     margin-top: 4px;
   }
  
  .modal-actions {
    display: flex;
    justify-content: flex-end;
    margin-top: 20px;
  }
  
  /* 弹窗按钮样式 */
  .btn-cancel {
    background-color: transparent;
    color: #6c7d81;
  }
  
  .btn-submit {
    background-color: transparent;
    color: #00ffff;
    text-shadow: 0 0 5px #00ffff;
  }
  </style>