import { createSlice } from "@reduxjs/toolkit";
import { request } from "@/utils";

const loginStore = createSlice({
  name: 'user',
  initialState:{
    // 先从本地取，取不到再初始化
    token: localStorage.getItem('token_key') || ''
  },
  // 同步处理方法
  reducers: {
    setToken (state,action) {
      state.token = action.payload
      // 存一份到本地
      localStorage.setItem('token_key',action.payload)
    }
  }
})

const {setToken} = loginStore.actions;
// 异步请求
const fetchUser = (loginForm) => {
  return async (dispatch) => {
    // 发送异步请求
    const res = await request.post('/authorizations',loginForm)
    // 提交同步action 进行token的存入
    dispatch(setToken(res.data.token))
  }
}

const userReducer = loginStore.reducer;
// 按需导出处理方法
export {setToken, fetchUser};
// 默认导出
export default userReducer;