// antd提供的图标
import  { HomeOutlined, FileTextOutlined, EditOutlined, LogoutOutlined } from '@ant-design/icons';
import React from "react"
import { Layout, Menu, Popconfirm } from 'antd'
import './index.scss'
import { Outlet } from 'react-router-dom';

const { Header, Content, Sider } = Layout;
const items = [
  {
    label: '首页',
    key: 1,
    icon: <HomeOutlined/>
  },
  {
    label: '文章管理',
    key: 2,
    icon: <FileTextOutlined/>
  },
  {
    label: '创建文章',
    key: 3,
    icon: <EditOutlined/>
  },
]

const JikeLayout = () => {
  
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
        <Sider width={200} className='layout-background'>
          <Menu
            mode="inline"
            theme='dark'
            defaultSelectedKeys={['1']}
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
