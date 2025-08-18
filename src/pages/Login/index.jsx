import { Card, Form, Input, Button } from "antd"
import logo from '@/assets/logo.png'
import './index.scss'

const Login = () => {
  // 获取表单数据
  const onFinish = (values) => {
    console.log(values);
    
  }
  return (
    <div className="login">
      <Card className="login-container">
        <img className="login-logo" src={logo} alt="" />
        {/* 登录表单 */}
        {/* validateTrigger 控制表单校验时机，onBlur：失焦时校验 */}
        <Form validateTrigger='onBlur' onFinish={onFinish}>
          <Form.Item
            label="手机号"
            name="mobile"
            rules={[
              { required: true, message: '请输入手机号！' },
              { pattern:/^1[3-9]\d{9}$/, message:'请输入正确格式的手机号！' }
            ]}
          >
            <Input size="large" placeholder="请输入手机号"/>
          </Form.Item>

          <Form.Item
            label="验证码"
            name="code"
            rules={[
              { required: true, message: '请输入验证码' },
              { pattern:/^\d{6}$/, message: '请输入正确格式的验证码'}
            ]}
          >
            {/* large 表示大尺寸 */}
            <Input size="large" placeholder="请输入验证码"/>
          </Form.Item>

          <Form.Item label={null}>
            {/* block 让按钮占据父容器的整个宽度 */}
            <Button type="primary" htmlType="submit" size="large" block>
            登录
          </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}

export default Login