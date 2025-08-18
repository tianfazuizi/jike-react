// 配置路由
import Layout from "@/pages/Layout";
import Login from "@/pages/Login";
import { createBrowserRouter } from "react-router-dom";
import { AuthRouter } from "@/components/authRouter";

const router = createBrowserRouter([
  {
    path:'/',
    element:<AuthRouter><Layout/></AuthRouter>
  },
  {
    path:'/login',
    element:<Login/>
  },

])

export default router