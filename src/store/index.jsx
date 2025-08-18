// 组合store
import { configureStore } from "@reduxjs/toolkit";
import userReducer from './modules/user'

const store = configureStore({
  reducer:{
    token : userReducer
  }
})

export default store