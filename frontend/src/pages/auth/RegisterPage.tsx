import { Button, Card, Form, Input, message } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { registerUser } from '../../api/auth';

export function RegisterPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  return (
    <Card className="mx-auto max-w-md" title="注册账号">
      <Form layout="vertical" onFinish={async (values) => {
        setLoading(true);
        try {
          await registerUser(values);
          message.success('注册成功，请登录');
          navigate('/login');
        } catch (error) {
          message.error(error instanceof Error ? error.message : '注册失败，请稍后重试');
        } finally {
          setLoading(false);
        }
      }}>
        <Form.Item name="username" label="用户名" rules={[{ required: true, message: '请输入用户名' }]}>
          <Input />
        </Form.Item>
        <Form.Item name="email" label="邮箱" rules={[{ required: true, type: 'email', message: '请输入有效邮箱' }]}>
          <Input />
        </Form.Item>
        <Form.Item name="password" label="密码" rules={[{ required: true, min: 8, message: '密码至少 8 位' }]}>
          <Input.Password />
        </Form.Item>
        <Button type="primary" htmlType="submit" block loading={loading}>注册</Button>
      </Form>
      <p className="mt-4 text-sm text-muted">已有账号？<Link to="/login">去登录</Link></p>
    </Card>
  );
}
