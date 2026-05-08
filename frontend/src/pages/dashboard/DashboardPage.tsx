import { Avatar, Button, Card, Col, Form, Input, InputNumber, message, Modal, Popconfirm, Row, Select, Space, Spin, Statistic, Table, Tabs, Tooltip, Upload } from 'antd';
import { FileTextOutlined, PictureOutlined, CommentOutlined, UserOutlined, EyeOutlined, PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { UploadFile } from 'antd/es/upload/interface';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPost, deletePost, fetchPosts, updatePost, ArticlePayload } from '../../api/posts';
import { createWork, deleteWork, fetchWorks, updateWork, WorkPayload } from '../../api/works';
import { fetchCategories } from '../../api/categories';
import { uploadMedia, MediaFile } from '../../api/media';
import { fetchStats, DashboardStats } from '../../api/stats';
import { fetchContactMessages, deleteContactMessage, markMessageRead, ContactMessage } from '../../api/contact';
import { Category, Article, Work } from '../../types/content';
import { QueryParams } from '../../types/api';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { ImageUpload } from '../../components/common/ImageUpload';
import MDEditor from '@uiw/react-md-editor';
import '@uiw/react-md-editor/markdown-editor.css';
import '@uiw/react-markdown-preview/markdown.css';
import { updateProfileThunk } from '../../store/slices/auth_slice';
import dayjs from 'dayjs';

function RichEditor(props: { height?: number; value?: string; onChange?: (v: string | undefined) => void }) {
  const [colorMode, setColorMode] = useState<'light' | 'dark'>('light');
  const observerRef = useRef<MutationObserver | null>(null);

  useEffect(() => {
    const update = () => {
      setColorMode(document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
    };
    update();
    observerRef.current = new MutationObserver(update);
    observerRef.current.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <div data-color-mode={colorMode}>
      <MDEditor {...props} />
    </div>
  );
}

const PAGE_SIZE = 10;

export function DashboardPage() {
  const [articleForm] = Form.useForm();
  const [workForm] = Form.useForm();
  const [editArticleForm] = Form.useForm();
  const [editWorkForm] = Form.useForm();
  const [profileForm] = Form.useForm();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const profileSaving = useAppSelector((state) => state.auth.loading);
  const [articleCategories, setArticleCategories] = useState<Category[]>([]);
  const [workCategories, setWorkCategories] = useState<Category[]>([]);
  const [uploadedMedia, setUploadedMedia] = useState<MediaFile[]>([]);
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [savingArticle, setSavingArticle] = useState(false);
  const [savingWork, setSavingWork] = useState(false);
  const [stats, setStats] = useState<DashboardStats | null>(null);

  // List state
  const [articles, setArticles] = useState<Article[]>([]);
  const [works, setWorks] = useState<Work[]>([]);
  const [articlesLoading, setArticlesLoading] = useState(false);
  const [worksLoading, setWorksLoading] = useState(false);
  const [articlePage, setArticlePage] = useState(1);
  const [workPage, setWorkPage] = useState(1);
  const [articleTotal, setArticleTotal] = useState(0);
  const [workTotal, setWorkTotal] = useState(0);

  // Contact messages state
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [messagePage, setMessagePage] = useState(1);
  const [messageTotal, setMessageTotal] = useState(0);

  // Edit modal state
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [editingWork, setEditingWork] = useState<Work | null>(null);
  const [savingEditArticle, setSavingEditArticle] = useState(false);
  const [savingEditWork, setSavingEditWork] = useState(false);

  // Active tab tracking for lazy loading
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchCategories('article').then(setArticleCategories);
    fetchCategories('work').then(setWorkCategories);
    fetchStats().then(setStats).catch(() => {});
  }, []);

  useEffect(() => {
    if (user) {
      profileForm.setFieldsValue({ username: user.username, avatarUrl: user.avatarUrl, bio: user.bio });
    }
  }, [profileForm, user]);

  const loadArticles = useCallback(async (page: number) => {
    setArticlesLoading(true);
    try {
      const data = await fetchPosts({ page, limit: PAGE_SIZE });
      setArticles(data.items);
      setArticleTotal(data.total);
    } finally {
      setArticlesLoading(false);
    }
  }, []);

  const loadWorks = useCallback(async (page: number) => {
    setWorksLoading(true);
    try {
      const data = await fetchWorks({ page, limit: PAGE_SIZE });
      setWorks(data.items);
      setWorkTotal(data.total);
    } finally {
      setWorksLoading(false);
    }
  }, []);

  const loadMessages = useCallback(async (page: number) => {
    setMessagesLoading(true);
    try {
      const data = await fetchContactMessages({ page, limit: PAGE_SIZE });
      setMessages(data.items);
      setMessageTotal(data.total);
    } finally {
      setMessagesLoading(false);
    }
  }, []);

  useEffect(() => {
    if (activeTab === 'articles') loadArticles(articlePage);
  }, [activeTab, articlePage, loadArticles]);

  useEffect(() => {
    if (activeTab === 'works') loadWorks(workPage);
  }, [activeTab, workPage, loadWorks]);

  useEffect(() => {
    if (activeTab === 'messages') loadMessages(messagePage);
  }, [activeTab, messagePage, loadMessages]);

  const categoryOptions = (categories: Category[]) => categories.map((c) => ({ label: c.name, value: c.id }));

  const handleCreateArticle = async (values: ArticlePayload) => {
    setSavingArticle(true);
    try {
      await createPost({ ...values, category_id: Number(values.category_id) });
      message.success('文章已发布');
      articleForm.resetFields();
      loadArticles(1);
      setArticlePage(1);
      fetchStats().then(setStats).catch(() => {});
    } finally {
      setSavingArticle(false);
    }
  };

  const handleEditArticle = async (values: ArticlePayload) => {
    if (!editingArticle) return;
    setSavingEditArticle(true);
    try {
      await updatePost(editingArticle.id, { ...values, category_id: Number(values.category_id) });
      message.success('文章已更新');
      setEditingArticle(null);
      loadArticles(articlePage);
    } finally {
      setSavingEditArticle(false);
    }
  };

  const handleDeleteArticle = async (id: number) => {
    await deletePost(id);
    message.success('文章已删除');
    loadArticles(articlePage);
    fetchStats().then(setStats).catch(() => {});
  };

  const handleUploadMedia = async (file: File) => {
    const media = await uploadMedia(file);
    setUploadedMedia((items) => [...items, media]);
    setFileList((items) => [...items, { uid: String(media.id), name: media.filename, status: 'done', url: media.url }]);
    message.success('媒体上传成功');
    return false;
  };

  const handleCreateWork = async (values: WorkPayload) => {
    setSavingWork(true);
    try {
      await createWork({
        ...values,
        category_id: Number(values.category_id),
        year: Number(values.year),
        media_ids: uploadedMedia.map((m) => m.id),
        cover_url: values.cover_url || uploadedMedia[0]?.url
      });
      message.success('作品已发布');
      workForm.resetFields();
      setUploadedMedia([]);
      setFileList([]);
      loadWorks(1);
      setWorkPage(1);
      fetchStats().then(setStats).catch(() => {});
    } finally {
      setSavingWork(false);
    }
  };

  const handleEditWork = async (values: WorkPayload) => {
    if (!editingWork) return;
    setSavingEditWork(true);
    try {
      await updateWork(editingWork.id, { ...values, category_id: Number(values.category_id), year: Number(values.year) });
      message.success('作品已更新');
      setEditingWork(null);
      loadWorks(workPage);
    } finally {
      setSavingEditWork(false);
    }
  };

  const handleDeleteWork = async (id: number) => {
    await deleteWork(id);
    message.success('作品已删除');
    loadWorks(workPage);
    fetchStats().then(setStats).catch(() => {});
  };

  const handleDeleteMessage = async (id: number) => {
    await deleteContactMessage(id);
    message.success('留言已删除');
    loadMessages(messagePage);
  };

  const handleMarkRead = async (id: number) => {
    await markMessageRead(id);
    loadMessages(messagePage);
  };

  const handleUpdateProfile = async (values: { username: string; avatarUrl?: string | null; bio?: string | null }) => {
    await dispatch(updateProfileThunk({ username: values.username, avatarUrl: values.avatarUrl || null, bio: values.bio || null })).unwrap();
    message.success('个人资料已更新');
  };

  const openEditArticle = (article: Article) => {
    setEditingArticle(article);
    editArticleForm.setFieldsValue({
      title: article.title,
      summary: article.summary ?? null,
      content: article.content,
      cover_url: article.coverUrl,
      category_id: article.categoryId ?? undefined
    });
  };

  const openEditWork = (work: Work) => {
    setEditingWork(work);
    editWorkForm.setFieldsValue({
      title: work.title,
      description: work.description ?? null,
      category_id: work.categoryId ?? undefined,
      year: work.year,
      cover_url: work.coverUrl
    });
  };

  const articleColumns = [
    { title: '标题', dataIndex: 'title', key: 'title', ellipsis: true },
    { title: '分类', dataIndex: 'categoryName', key: 'categoryName', width: 100 },
    { title: '浏览', dataIndex: 'viewCount', key: 'viewCount', width: 70 },
    { title: '评论', dataIndex: 'commentCount', key: 'commentCount', width: 70 },
    { title: '日期', dataIndex: 'createdAt', key: 'createdAt', width: 110, render: (v: string) => dayjs(v).format('YYYY-MM-DD') },
    {
      title: '操作', key: 'action', width: 300, align: 'center' as const,
      render: (_: unknown, record: Article) => (
        <Space>
          <Tooltip title="查看详情">
            <Button type="link" icon={<EyeOutlined />} onClick={() => window.open(`/blog/${record.id}`, '_blank')}>查看</Button>
          </Tooltip>
          <Button type="link" icon={<EditOutlined />} onClick={() => openEditArticle(record)}>编辑</Button>
          <Popconfirm title="确定删除此文章？" onConfirm={() => handleDeleteArticle(record.id)} okText="删除" cancelText="取消">
            <Button type="link" danger icon={<DeleteOutlined />}>删除</Button>
          </Popconfirm>
        </Space>
      )
    }
  ];

  const workColumns = [
    { title: '标题', dataIndex: 'title', key: 'title', ellipsis: true },
    { title: '分类', dataIndex: 'categoryName', key: 'categoryName', width: 100 },
    { title: '年份', dataIndex: 'year', key: 'year', width: 70 },
    { title: '浏览', dataIndex: 'viewCount', key: 'viewCount', width: 70 },
    { title: '日期', dataIndex: 'createdAt', key: 'createdAt', width: 110, render: (v: string) => dayjs(v).format('YYYY-MM-DD') },
    {
      title: '操作', key: 'action', width: 300, align: 'center' as const,
      render: (_: unknown, record: Work) => (
        <Space>
          <Tooltip title="查看详情">
            <Button type="link" icon={<EyeOutlined />} onClick={() => window.open(`/portfolio/${record.id}`, '_blank')}>查看</Button>
          </Tooltip>
          <Button type="link" icon={<EditOutlined />} onClick={() => openEditWork(record)}>编辑</Button>
          <Popconfirm title="确定删除此作品？" onConfirm={() => handleDeleteWork(record.id)} okText="删除" cancelText="取消">
            <Button type="link" danger icon={<DeleteOutlined />}>删除</Button>
          </Popconfirm>
        </Space>
      )
    }
  ];

  const messageColumns = [
    { title: '姓名', dataIndex: 'name', key: 'name', width: 120 },
    { title: '邮箱', dataIndex: 'email', key: 'email', width: 200, ellipsis: true },
    { title: '留言', dataIndex: 'message', key: 'message', ellipsis: true },
    { title: '状态', dataIndex: 'isRead', key: 'isRead', width: 80, render: (v: boolean) => v ? <span className="text-muted">已读</span> : <span className="font-semibold text-primary">未读</span> },
    { title: '时间', dataIndex: 'createdAt', key: 'createdAt', width: 150, render: (v: string) => dayjs(v).format('YYYY-MM-DD HH:mm') },
    {
      title: '操作', key: 'action', width: 160, align: 'center' as const,
      render: (_: unknown, record: ContactMessage) => (
        <Space>
          {!record.isRead && <Button type="link" size="small" onClick={() => handleMarkRead(record.id)}>标为已读</Button>}
          <Popconfirm title="确定删除此留言？" onConfirm={() => handleDeleteMessage(record.id)} okText="删除" cancelText="取消">
            <Button type="link" danger size="small" icon={<DeleteOutlined />}>删除</Button>
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <Card title="内容管理 Dashboard">
      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        items={[
          {
            key: 'overview',
            label: '概览',
            children: stats ? (
              <div>
                <Row gutter={[16, 16]} className="mb-6">
                  <Col xs={12} sm={6}>
                    <Card><Statistic title="文章" value={stats.articles.total} prefix={<FileTextOutlined />} suffix={<span className="text-sm text-muted">/ {stats.articles.views} 浏览</span>} /></Card>
                  </Col>
                  <Col xs={12} sm={6}>
                    <Card><Statistic title="作品" value={stats.works.total} prefix={<PictureOutlined />} suffix={<span className="text-sm text-muted">/ {stats.works.views} 浏览</span>} /></Card>
                  </Col>
                  <Col xs={12} sm={6}>
                    <Card><Statistic title="评论" value={stats.comments.total} prefix={<CommentOutlined />} /></Card>
                  </Col>
                  <Col xs={12} sm={6}>
                    <Card><Statistic title="用户" value={stats.users.total} prefix={<UserOutlined />} /></Card>
                  </Col>
                </Row>
                <Row gutter={[16, 16]}>
                  <Col xs={24} sm={12}>
                    <Card title="总浏览量">
                      <Statistic value={stats.articles.views + stats.works.views} prefix={<EyeOutlined />} />
                    </Card>
                  </Col>
                </Row>
              </div>
            ) : <Spin />
          },
          {
            key: 'articles',
            label: '文章管理',
            children: (
              <Tabs
                items={[
                  {
                    key: 'article-list',
                    label: '文章列表',
                    children: (
                      <Table
                        dataSource={articles}
                        columns={articleColumns}
                        rowKey="id"
                        loading={articlesLoading}
                        pagination={{
                          current: articlePage,
                          total: articleTotal,
                          pageSize: PAGE_SIZE,
                          showSizeChanger: false,
                          onChange: (p) => setArticlePage(p)
                        }}
                      />
                    )
                  },
                  {
                    key: 'article-create',
                    label: '新建文章',
                    children: (
                      <Form form={articleForm} layout="vertical" onFinish={handleCreateArticle} className="max-w-3xl">
                        <Form.Item label="文章标题" name="title" rules={[{ required: true, message: '请输入文章标题' }]}>
                          <Input maxLength={100} />
                        </Form.Item>
                        <Form.Item label="摘要" name="summary">
                          <Input.TextArea rows={3} maxLength={255} />
                        </Form.Item>
                        <Form.Item label="分类" name="category_id" rules={[{ required: true, message: '请选择分类' }]}>
                          <Select options={categoryOptions(articleCategories)} placeholder="请选择文章分类" />
                        </Form.Item>
                        <Form.Item label="封面图片" name="cover_url">
                          <ImageUpload label="上传封面图片" />
                        </Form.Item>
                        <Form.Item label="正文" name="content" rules={[{ required: true, message: '请输入正文' }]}>
                          <RichEditor height={400} />
                        </Form.Item>
                        <Button type="primary" htmlType="submit" loading={savingArticle} icon={<PlusOutlined />}>发布文章</Button>
                      </Form>
                    )
                  }
                ]}
              />
            )
          },
          {
            key: 'works',
            label: '作品管理',
            children: (
              <Tabs
                items={[
                  {
                    key: 'work-list',
                    label: '作品列表',
                    children: (
                      <Table
                        dataSource={works}
                        columns={workColumns}
                        rowKey="id"
                        loading={worksLoading}
                        pagination={{
                          current: workPage,
                          total: workTotal,
                          pageSize: PAGE_SIZE,
                          showSizeChanger: false,
                          onChange: (p) => setWorkPage(p)
                        }}
                      />
                    )
                  },
                  {
                    key: 'work-create',
                    label: '新建作品',
                    children: (
                      <Form form={workForm} layout="vertical" onFinish={handleCreateWork} className="max-w-3xl">
                        <Form.Item label="作品标题" name="title" rules={[{ required: true, message: '请输入作品标题' }]}>
                          <Input maxLength={100} placeholder="例如：城市光影短片" />
                        </Form.Item>
                        <Form.Item label="作品描述" name="description">
                          <RichEditor height={300} />
                        </Form.Item>
                        <Form.Item label="分类" name="category_id" rules={[{ required: true, message: '请选择分类' }]}>
                          <Select options={categoryOptions(workCategories)} placeholder="请选择作品分类" />
                        </Form.Item>
                        <Form.Item label="年份" name="year" rules={[{ required: true, message: '请输入年份' }]}>
                          <InputNumber className="w-full" min={1900} max={2100} />
                        </Form.Item>
                        <Form.Item label="封面图片" name="cover_url">
                          <ImageUpload label="上传封面图片" />
                        </Form.Item>
                        <Form.Item label="上传图片或视频">
                          <Upload
                            fileList={fileList}
                            beforeUpload={(file) => handleUploadMedia(file)}
                            onRemove={(file) => {
                              setFileList((items) => items.filter((item) => item.uid !== file.uid));
                              setUploadedMedia((items) => items.filter((item) => String(item.id) !== file.uid));
                            }}
                          >
                            <Button>选择文件</Button>
                          </Upload>
                        </Form.Item>
                        <Button type="primary" htmlType="submit" loading={savingWork} icon={<PlusOutlined />}>发布作品</Button>
                      </Form>
                    )
                  }
                ]}
              />
            )
          },
          {
            key: 'messages',
            label: '留言管理',
            children: (
              <Table
                dataSource={messages}
                columns={messageColumns}
                rowKey="id"
                loading={messagesLoading}
                pagination={{
                  current: messagePage,
                  total: messageTotal,
                  pageSize: PAGE_SIZE,
                  showSizeChanger: false,
                  onChange: (p) => setMessagePage(p)
                }}
              />
            )
          },
          {
            key: 'settings',
            label: '设置',
            children: (
              <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
                <Card className="text-center">
                  <Avatar size={96} src={user?.avatarUrl} className="mb-4 bg-gradient-to-br from-[#5B7CFF] to-[#FF7AC8] text-3xl font-black">
                    {user?.username?.slice(0, 1).toUpperCase() ?? 'U'}
                  </Avatar>
                  <h3 className="mb-2 text-xl font-black text-title">{user?.username ?? '未登录用户'}</h3>
                  <p className="text-muted">{user?.bio ?? '补充个人简介后，会在文章详情作者卡片中展示。'}</p>
                </Card>
                <Form form={profileForm} layout="vertical" onFinish={handleUpdateProfile} className="max-w-3xl">
                  <Form.Item label="昵称" name="username" rules={[{ required: true, message: '请输入昵称' }, { min: 2, message: '昵称至少 2 个字符' }]}>
                    <Input maxLength={50} placeholder="展示在文章作者信息中" />
                  </Form.Item>
                  <Form.Item label="头像" name="avatarUrl">
                    <ImageUpload label="上传头像" />
                  </Form.Item>
                  <Form.Item label="个人简介" name="bio">
                    <Input.TextArea rows={5} maxLength={500} placeholder="介绍你的创作方向、技术栈或联系方式" />
                  </Form.Item>
                  <Button type="primary" htmlType="submit" loading={profileSaving}>保存个人资料</Button>
                </Form>
              </div>
            )
          }
        ]}
      />

      {/* Edit Article Modal */}
      <Modal
        title="编辑文章"
        open={!!editingArticle}
        onCancel={() => setEditingArticle(null)}
        footer={null}
        width={720}
        destroyOnClose
      >
        <Form form={editArticleForm} layout="vertical" onFinish={handleEditArticle} className="max-w-3xl">
          <Form.Item label="文章标题" name="title" rules={[{ required: true, message: '请输入文章标题' }]}>
            <Input maxLength={100} />
          </Form.Item>
          <Form.Item label="摘要" name="summary">
            <Input.TextArea rows={3} maxLength={255} />
          </Form.Item>
          <Form.Item label="分类" name="category_id" rules={[{ required: true, message: '请选择分类' }]}>
            <Select options={categoryOptions(articleCategories)} placeholder="请选择文章分类" />
          </Form.Item>
          <Form.Item label="封面图片" name="cover_url">
            <ImageUpload label="上传封面图片" />
          </Form.Item>
          <Form.Item label="正文" name="content" rules={[{ required: true, message: '请输入正文' }]}>
            <RichEditor height={400} />
          </Form.Item>
          <Button type="primary" htmlType="submit" loading={savingEditArticle}>保存修改</Button>
        </Form>
      </Modal>

      {/* Edit Work Modal */}
      <Modal
        title="编辑作品"
        open={!!editingWork}
        onCancel={() => setEditingWork(null)}
        footer={null}
        width={720}
        destroyOnClose
      >
        <Form form={editWorkForm} layout="vertical" onFinish={handleEditWork} className="max-w-3xl">
          <Form.Item label="作品标题" name="title" rules={[{ required: true, message: '请输入作品标题' }]}>
            <Input maxLength={100} />
          </Form.Item>
          <Form.Item label="作品描述" name="description">
            <RichEditor height={300} />
          </Form.Item>
          <Form.Item label="分类" name="category_id" rules={[{ required: true, message: '请选择分类' }]}>
            <Select options={categoryOptions(workCategories)} placeholder="请选择作品分类" />
          </Form.Item>
          <Form.Item label="年份" name="year" rules={[{ required: true, message: '请输入年份' }]}>
            <InputNumber className="w-full" min={1900} max={2100} />
          </Form.Item>
          <Form.Item label="封面图片" name="cover_url">
            <ImageUpload label="上传封面图片" />
          </Form.Item>
          <Button type="primary" htmlType="submit" loading={savingEditWork}>保存修改</Button>
        </Form>
      </Modal>
    </Card>
  );
}
