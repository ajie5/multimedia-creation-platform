import { Button, Card, Form, Input, message } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { loginThunk } from '../../store/slices/auth_slice';

export function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const loading = useAppSelector((state) => state.auth.loading);

  return (
    <Card className="mx-auto max-w-md" title="登录">
      <Form layout="vertical" onFinish={async (values) => {
        try {
          await dispatch(loginThunk({
            email: String(values.email).trim().replace(/\s+/g, ''),
            password: String(values.password).trim()
          })).unwrap();
          message.success('登录成功');
          navigate('/dashboard');
        } catch (error) {
          message.error(error instanceof Error ? error.message : '登录失败，请检查邮箱和密码');
        }
      }}>
        <Form.Item name="email" label="邮箱" rules={[{ required: true, type: 'email', message: '请输入有效邮箱' }]}>
          <Input />
        </Form.Item>
        <Form.Item name="password" label="密码" rules={[{ required: true, message: '请输入密码' }]}>
          <Input.Password />
        </Form.Item>
        <Button type="primary" htmlType="submit" block loading={loading}>登录</Button>
      </Form>
      <p className="mt-4 text-sm text-muted">还没有账号？<Link to="/register">立即注册</Link></p>
    </Card>
  );
}
