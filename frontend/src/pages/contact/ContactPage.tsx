import { useState } from 'react';
import { Button, Card, Form, Input, message, Result } from 'antd';
import { submitContact } from '../../api/contact';
import { useAppSelector } from '../../store/hooks';

export function ContactPage() {
  const owner = useAppSelector((state) => state.site.owner);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const ownerName = owner?.username ?? '个人博主';

  const handleSubmit = async (values: { name: string; email: string; message: string }) => {
    setLoading(true);
    try {
      await submitContact(values);
      setSubmitted(true);
      message.success('留言已发送，我会尽快回复！');
    } catch {
      message.error('发送失败，请稍后再试');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <Card>
        <Result
          status="success"
          title="留言已收到"
          subTitle="感谢你的留言，我会尽快通过邮箱回复你。"
          extra={<Button type="primary" onClick={() => setSubmitted(false)}>继续留言</Button>}
        />
      </Card>
    );
  }

  return (
    <Card title={`联系${ownerName}`}>
      <Form layout="vertical" className="max-w-xl" onFinish={handleSubmit}>
        <Form.Item label="姓名" name="name" rules={[{ required: true, message: '请输入姓名' }]}>
          <Input maxLength={50} />
        </Form.Item>
        <Form.Item label="邮箱" name="email" rules={[{ required: true, message: '请输入邮箱' }, { type: 'email', message: '请输入有效的邮箱地址' }]}>
          <Input maxLength={100} />
        </Form.Item>
        <Form.Item label="留言" name="message" rules={[{ required: true, message: '请输入留言内容' }]}>
          <Input.TextArea rows={4} maxLength={1000} showCount />
        </Form.Item>
        <Button type="primary" htmlType="submit" loading={loading}>发送</Button>
      </Form>
    </Card>
  );
}
