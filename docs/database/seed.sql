USE multimedia_platform;

INSERT INTO categories (name, type) VALUES
('摄影', 'work'),
('视频', 'work'),
('设计', 'work'),
('数字艺术', 'work'),
('创作笔记', 'article'),
('技术分享', 'article'),
('生活随笔', 'article'),
('资源分享', 'article');

INSERT INTO tags (name) VALUES
('React'), ('设计'), ('摄影'), ('视频'), ('作品集'), ('性能优化');

INSERT INTO users (username, email, password_hash, avatar_url, bio, role) VALUES
('个人博主', '1759277918@qq.com', '$2a$10$2pJRkcCESMe47B2XNnSQ4e0KkNbghJULERl5N6mSem4d0vM5fvux.', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80', '热爱影像、设计与技术的个人创作者，记录作品背后的方法和灵感。', 'admin');

INSERT INTO articles (user_id, title, summary, content, cover_url, category_id, view_count) VALUES
(1, '用镜头记录城市的光影层次', '从取景、色彩到叙事节奏，整理一次城市影像创作的完整流程。', '城市影像最迷人的地方，是同一个街角会在不同时间呈现完全不同的气质。\n\n## 光线观察\n\n我通常会先观察光线，再决定画面的情绪：清晨适合柔和的长焦压缩，傍晚则适合更具张力的广角构图。\n\n## 取景节奏\n\n拍摄前会用 10 分钟绕街区走一圈，寻找能形成前景、中景、背景层次的位置。\n\n## 后期整理\n\n最后统一色温和对比度，让整组照片保留城市夜晚的湿润空气感。', 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=80', 5, 128),
(1, '个人作品集平台的 MVP 设计思路', '如何把博客、作品展示和评论互动压缩进一个轻量但完整的 MVP。', '## 核心路径\n\nMVP 的重点不是功能越多越好，而是让用户能完整完成一次核心路径：浏览、筛选、阅读、互动和发布。\n\n## 功能边界\n\n先把文章、作品、评论和后台发布打通，再考虑复杂编辑器、统计分析和协作能力。', 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80', 6, 96),
(1, '夜间模式下的个人网站视觉体验', '黑夜主题不只是换色，还要控制对比、发光和阅读舒适度。', '## 暗色层次\n\n暗色主题需要保留足够的卡片层级，让内容不会沉进背景里。\n\n## 交互动效\n\n轻微浮动、玻璃拟态和渐变高光能让个人站点更有生命力。', 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=80', 6, 72);

INSERT INTO works (user_id, title, description, cover_url, category_id, year, view_count) VALUES
(1, '霓虹街区摄影组图', '一组围绕夜间霓虹、雨后反射和街头人物剪影展开的城市摄影。', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80', 1, 2026, 342),
(1, '短片：午后风经过房间', '一支 60 秒生活感短片，用慢镜头和环境声表现安静的午后。', 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80', 2, 2025, 215),
(1, '个人品牌视觉实验', '将蓝色渐变、玻璃拟态和柔和阴影结合，探索更轻盈的个人品牌视觉。', 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=80', 3, 2026, 178),
(1, '数字海报动效练习', '面向社交媒体发布的动态海报实验，强调节奏、层次和色彩冲击。', 'https://images.unsplash.com/photo-1558655146-364adaf1fcc9?auto=format&fit=crop&w=1200&q=80', 4, 2026, 141);

INSERT INTO comments (user_id, target_type, target_id, content) VALUES
(1, 'work', 1, '这组夜景的颜色层次很舒服。'),
(1, 'article', 1, '期待后续补充更多调色流程。');
