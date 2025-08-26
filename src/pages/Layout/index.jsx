// antd提供的图标
import  { HomeOutlined, FileTextOutlined, EditOutlined, LogoutOutlined } from '@ant-design/icons';
import React from "react"
import { Layout, Menu, Popconfirm } from 'antd'
import './index.scss'
import { Outlet, useLocation, useNavigate } from 'react-router-dom';

const { Header, Content, Sider } = Layout;
const items = [
  {
    // 将 key 改为路由地址，点击时传key
    label: '首页',
    key: '/',
    icon: <HomeOutlined/>
  },
  {
    label: '文章管理',
    key: '/article',
    icon: <FileTextOutlined/>
  },
  {
    label: '创建文章',
    key: '/publish',
    icon: <EditOutlined/>
  },
]

const JikeLayout = () => {
  const navigate = useNavigate()
  // 点击侧边栏实现路由跳转
  const onMenuClick = (router) => {
    navigate(router.key)
  }
  // 获取当前路由信息
  const location = useLocation()
  const selectedKey = location.pathname
  return (
    <Layout>
      <Header style={{ display: 'flex', alignItems: 'center' }}>
        <div className="logo" />
        <div className="user-info">
          <div className="user">用户名</div>
          <div className="tuichu">
            <Popconfirm title = '是否确认退出' okText = '确认'cancelText = '取消'>
              <LogoutOutlined/> 退出
            </Popconfirm>
          </div>
        </div>
      </Header>
      <Layout>
        {/* 侧边栏 */}
        <Sider width={200} className='layout-background'>
          <Menu
            mode="inline"
            theme='dark'
            onClick={onMenuClick}
            // 当前选中的菜单项
            selectedKeys={selectedKey}
            style={{ height: '100%', borderInlineEnd: 0 }}
            items={items}
          />
        </Sider>
        <Layout style={{ padding: '0 24px 24px' }}>
          <Content style={{ padding: 24, margin: 0,}}>
            {/* 二级路由出口 */}
            <Outlet/>
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
};
export default JikeLayout;
