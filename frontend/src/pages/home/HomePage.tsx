import { useEffect } from 'react';
import { Button, Card } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import { ArticleCard } from '../../components/blog/ArticleCard';
import { WorkCard } from '../../components/portfolio/WorkCard';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchPostsThunk } from '../../store/slices/article_slice';
import { fetchWorksThunk } from '../../store/slices/work_slice';

export function HomePage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const latestWorks = useAppSelector((state) => state.works.list?.items ?? []);
  const latestArticles = useAppSelector((state) => state.articles.list?.items ?? []);

  useEffect(() => {
    dispatch(fetchWorksThunk({ page: 1, limit: 3 }));
    dispatch(fetchPostsThunk({ page: 1, limit: 3 }));
  }, [dispatch]);

  return (
    <div className="page-enter space-y-12">
      <section className="glass-panel relative overflow-hidden p-8 md:p-14">
        <div className="hero-orb right-14 top-10 h-24 w-24 bg-[#FF7AC8]/40" />
        <div className="hero-orb bottom-12 right-44 h-16 w-16 bg-[#21D4FD]/45" style={{ animationDelay: '1.2s' }} />
        <div className="hero-orb right-8 top-48 h-32 w-32 bg-[#5B7CFF]/20" style={{ animationDelay: '2s' }} />
        <div className="relative z-[1] grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          <div>
            <p className="interactive-chip mb-5 text-sm font-semibold text-primary">个人博客 · 作品集 · 多媒体展示</p>
            <h1 className="mb-5 max-w-3xl text-5xl font-black leading-tight text-title md:text-7xl">
              让文章、影像和作品像展厅一样流动。
            </h1>
            <p className="mb-8 max-w-2xl text-lg leading-8 text-body">
              为设计师、技术写作者和内容创作者打造的轻量个人品牌主页，支持作品筛选、评论互动和后台发布。
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/portfolio"><Button type="primary" size="large">进入 3D 作品展厅</Button></Link>
              <Link to="/blog"><Button size="large">阅读创作日志</Button></Link>
            </div>
          </div>
          <div className="relative min-h-[360px]">
            <div className="lift-card absolute left-4 top-4 w-64 rounded-[32px] bg-white/80 p-4 shadow-2xl backdrop-blur dark-soft-block">
              <img className="h-40 w-full rounded-[24px] object-cover" src={latestWorks[0]?.coverUrl ?? 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=900&q=80'} alt={latestWorks[0]?.title ?? '城市影像'} />
              <p className="mt-4 font-bold text-title">{latestWorks[0]?.title ?? '城市光影专题'}</p>
              <p className="text-sm text-muted">{latestWorks[0]?.categoryName ?? '摄影'} · {latestWorks[0]?.year ?? 2026}</p>
            </div>
            <div className="lift-card absolute bottom-6 right-4 w-72 rounded-[32px] bg-white/75 p-5 shadow-2xl backdrop-blur dark-soft-block">
              <p className="mb-3 text-sm font-semibold text-primary">实时内容数据</p>
              <div className="grid grid-cols-3 gap-3 text-center">
                <span className="rounded-2xl bg-[#EEF3FF] p-3"><b className="block text-xl text-title">{latestWorks.length}</b><small>最新作品</small></span>
                <span className="rounded-2xl bg-[#FFF0FA] p-3"><b className="block text-xl text-title">{latestArticles.length}</b><small>最新文章</small></span>
                <span className="rounded-2xl bg-[#EFFFFD] p-3"><b className="block text-xl text-title">{latestWorks.reduce((sum, item) => sum + (item.commentCount ?? 0), 0) + latestArticles.reduce((sum, item) => sum + (item.commentCount ?? 0), 0)}</b><small>评论</small></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-primary">LATEST WORKS</p>
            <h2 className="text-3xl font-black text-title">最新作品</h2>
          </div>
          <Link to="/portfolio"><Button>查看全部</Button></Link>
        </div>
        <div className="card-grid">
          {latestWorks.map((work) => <WorkCard key={work.id} work={work} onClick={(workId) => navigate(`/portfolio/${workId}`)} />)}
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-primary">LATEST ARTICLES</p>
            <h2 className="text-3xl font-black text-title">最新文章</h2>
          </div>
          <Link to="/blog"><Button>查看全部</Button></Link>
        </div>
        <div className="card-grid">
          {latestArticles.map((article) => <ArticleCard key={article.id} article={article} onClick={(articleId) => navigate(`/blog/${articleId}`)} />)}
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-primary">FEATURES</p>
            <h2 className="text-3xl font-black text-title">核心能力</h2>
          </div>
        </div>
        <div className="card-grid">
          {[
            ['图片/视频作品上传', '上传素材后快速生成作品卡片，适合摄影、短片和视觉设计。'],
            ['分类与年份筛选', '用轻量筛选帮助访客快速找到感兴趣的创作主题。'],
            ['技术文章发布', '以纯文本/Markdown 原文形式沉淀创作过程与经验。'],
            ['简单评论互动', '访客登录后可在作品或文章下留下反馈。']
          ].map(([title, desc], index) => (
            <Card key={title} className="lift-card" title={<span className="text-title">{title}</span>}>
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-[#5B7CFF] to-[#FF7AC8] text-lg font-black text-white">{index + 1}</div>
              <p className="text-body">{desc}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
