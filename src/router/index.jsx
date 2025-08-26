// 配置路由
import JikeLayout from "@/pages/Layout";
import Login from "@/pages/Login";
import { createBrowserRouter } from "react-router-dom";
import { AuthRouter } from "@/components/authRouter";
import Home from "@/pages/Home";
import Article from "@/pages/Article";
import Publish from "@/pages/Publish";

const router = createBrowserRouter([
  {
    path:'/',
    element:<AuthRouter><JikeLayout/></AuthRouter>,
    children:[
      {
        path:'home',
        element:<Home/>
      },
      {
        path:'article',
        element:<Article/>
      },
      {
        path:'publish',
        element:<Publish/>
      }
    ]
  },
  {
    path:'/login',
    element:<Login/>
  },

])

export default router