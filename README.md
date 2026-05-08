# 多媒体创作与展示平台

轻量级个人博客 + 作品集平台，支持文章、图片/视频作品、分类/年份筛选、评论、认证和 Dashboard 管理。

## 技术栈

- Frontend: React 18 + Vite + TypeScript + Redux Toolkit + React Router + Ant Design + Tailwind CSS
- Backend: Node.js + Express + TypeScript + MySQL 8.0
- Auth: JWT Access Token + Refresh Token
- Upload: 本地 `backend/uploads`

## 本地开发

### 前置条件

- Node.js 18+
- npm
- MySQL 8.0

### 数据库初始化

1. 创建 MySQL 数据库 `multimedia_platform`。
2. 使用 `docs/database/schema.sql` 创建表。
3. 使用 `docs/database/seed.sql` 初始化分类和标签。
4. 如需修改数据库连接信息，复制并编辑后端环境文件：

```bash
cd backend
cp .env.development .env
```

默认后端开发环境使用：

```env
DATABASE_URL=mysql://root:password@localhost:3306/multimedia_platform
PORT=5000
CORS_ORIGIN=http://localhost:3000
```

### 启动后端

```bash
cd backend
npm install
npm run dev
```

启动成功后会看到：

```text
API server listening on http://localhost:5000
```

### 启动前端

```bash
cd frontend
npm install
npm run dev
```

启动成功后会看到 Vite 输出本地访问地址。

### 默认访问地址

- 前端：`http://localhost:3000`
- 后端 API：`http://localhost:5000/api/v1`
- 上传资源：`http://localhost:5000/uploads`

前端开发环境默认读取 `frontend/.env.development`：

```env
VITE_API_URL=http://localhost:5000/api/v1
VITE_CDN_URL=http://localhost:5000/uploads
VITE_APP_TITLE=多媒体创作与展示平台
```

## 常用命令

### Backend

```bash
cd backend
npm run dev      # 启动开发服务
npm run build    # 编译 TypeScript
npm start        # 运行 dist/server.js
npm test         # 运行测试
```

### Frontend

```bash
cd frontend
npm run dev      # 启动 Vite 开发服务
npm run build    # 类型检查并构建生产包
npm run preview  # 预览生产构建
npm test         # 运行测试
```

## MVP 功能

- 公共首页、作品列表/详情、文章列表/详情
- 分类、年份、关键词筛选
- 注册、登录、刷新 token、个人信息
- 图片/视频上传与作品创建
- 文章创建与管理
- 文章/作品评论
- 响应式布局与 Dashboard 路由守卫
