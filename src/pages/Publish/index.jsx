import { Breadcrumb, Card, Form,Input, Button, Select } from "antd"
import { Link } from "react-router-dom"
import './index.scss'
import ReactQuill from 'react-quill'
import "react-quill/dist/quill.snow.css";
import { getChannelsApi } from "@/apis/article";
import { useEffect, useState } from "react";

const Publish = () => {
  // 获取频道列表
  const [channelsList,setChannelsList] = useState([])
  useEffect(() => {
    // 封装函数，在函数体内调用接口
    const getChannelsList = async () => {
      const res = await getChannelsApi()
      setChannelsList(res.data.channels)
    }
    getChannelsList()
  },[])


  return (
    <div className="publish">
      <Card title={
        // 面包屑：实现导航栏
        <Breadcrumb items={[
          { title:<Link to='/'>首页</Link>, },
          { title:'发布文章' }
        ]}/>
      }>
        <Form validateTrigger='onBlur'
          // 定义表单中所有‘标签’所在的网格列数，决定标签在水平方向上占用空间
          labelCol={{ span: 4 }}
          // 定义输入项(如Input、Select等)所在网格列数
          wrapperCol={{ span: 16 }}
          initialValues={{ type: 1 }}
        >
          <Form.Item
            label="标题"
            name="headline"
            rules={[
              { required: true, message: '请输入标题！' },
            ]}
          >
            <Input size="large" placeholder="请输入文章标题" style={{width:400}}/>
          </Form.Item>

          <Form.Item
            label="频道"
            name="pindao"
            rules={[
              { required: true, message: '请选择文章频道' },
            ]}
          >
            {/* 下拉菜单选择频道 */}
            <Select size="large" placeholder="请选择文章频道" style={{ width: 400 }} 
              options={ channelsList.map(item => ({
                value:item.id, label:item.name
              }))}
            />
          </Form.Item>

          <Form.Item
            label="内容"
            name="area"
            rules={[
              { required: true, message: '请输入文章内容！' },
            ]}
          >
            <ReactQuill
              className="publish-quill"
              theme="snow"
              placeholder="请输入文章内容"
            />
          </Form.Item>

          <Form.Item label={null}>
            {/* block 让按钮占据父容器的整个宽度 */}
            <Button type="primary" htmlType="submit" size="middle">
            发布文章
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}

export default Publish