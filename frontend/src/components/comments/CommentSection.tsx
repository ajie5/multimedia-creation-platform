import { Button, Card, Form, Input, List, Space, Typography } from 'antd';
import { useEffect } from 'react';
import { createCommentThunk, deleteCommentThunk, fetchCommentsThunk } from '../../store/slices/comment_slice';
import { useAppDispatch, useAppSelector } from '../../store/hooks';

interface CommentSectionProps {
  targetType: 'article' | 'work';
  targetId: number;
}

export function CommentSection({ targetType, targetId }: CommentSectionProps) {
  const [form] = Form.useForm<{ content: string }>();
  const dispatch = useAppDispatch();
  const { accessToken, user } = useAppSelector((state) => state.auth);
  const { items, loading } = useAppSelector((state) => state.comments);

  useEffect(() => {
    dispatch(fetchCommentsThunk({ targetType, targetId }));
  }, [dispatch, targetType, targetId]);

  const handleSubmit = async (values: { content: string }) => {
    await dispatch(createCommentThunk({ targetType, targetId, content: values.content })).unwrap();
    form.resetFields();
  };

  return (
    <Card title="评论互动">
      <List
        className="mb-4"
        loading={loading}
        dataSource={items}
        locale={{ emptyText: '暂无评论，来写下第一条反馈吧。' }}
        renderItem={(comment) => (
          <List.Item
            actions={accessToken && (user?.role === 'admin' || user?.id === comment.userId) ? [
              <Button key="delete" type="link" danger onClick={() => dispatch(deleteCommentThunk(comment.id))}>
                删除
              </Button>
            ] : []}
          >
            <List.Item.Meta
              title={
                <Space>
                  <span>{comment.username}</span>
                  <Typography.Text type="secondary" className="text-xs">
                    {new Date(comment.createdAt).toLocaleString()}
                  </Typography.Text>
                </Space>
              }
              description={<span className="whitespace-pre-wrap">{comment.content}</span>}
            />
          </List.Item>
        )}
      />
      {accessToken ? (
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item name="content" rules={[{ required: true, message: '评论内容不能为空' }]}>
            <Input.TextArea rows={4} maxLength={1000} placeholder="写下你的反馈" />
          </Form.Item>
          <Button type="primary" htmlType="submit">发表评论</Button>
        </Form>
      ) : (
        <p className="text-muted">登录后即可发表评论。</p>
      )}
    </Card>
  );
}
