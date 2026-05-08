import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Avatar, Card, List, Spin, Tag } from 'antd';
import dayjs from 'dayjs';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchWorkThunk, fetchWorksThunk } from '../../store/slices/work_slice';
import { CommentSection } from '../../components/comments/CommentSection';
import { MediaGallery } from '../../components/portfolio/MediaGallery';

export function PortfolioDetailPage() {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const work = useAppSelector((state) => state.works.detail);
  const latestWorks = useAppSelector((state) => state.works.list?.items ?? []);

  useEffect(() => {
    if (id) {
      dispatch(fetchWorkThunk(Number(id)));
      dispatch(fetchWorksThunk({ page: 1, limit: 5 }));
    }
  }, [dispatch, id]);

  if (!work) {
    return <Spin />;
  }

  const authorName = work.authorName ?? '个人博主';
  const authorBio = work.authorBio ?? '记录技术、影像与创作灵感的个人博客作者。';
  const filteredLatestWorks = latestWorks.filter((item) => item.id !== work.id).slice(0, 4);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
      <div className="space-y-6">
        <Card>
          {work.coverUrl && <img className="mb-6 max-h-[560px] w-full rounded-[28px] object-cover" src={work.coverUrl} alt={work.title} />}
          <Tag color="blue" className="mb-4">{work.categoryName ?? '作品'}</Tag>
          {work.tags && work.tags.length > 0 && (
            <div className="mb-4 flex flex-wrap gap-2">
              {work.tags.map((tag) => <Tag key={tag.id}>{tag.name}</Tag>)}
            </div>
          )}
          <h1 className="mb-3 text-3xl font-black leading-tight text-title md:text-5xl">{work.title}</h1>
          <p className="mb-8 text-muted">{work.year} · 浏览 {work.viewCount ?? 0} · 评论 {work.commentCount ?? 0}</p>
          <article className="article-content whitespace-pre-wrap leading-8 text-body">{work.description ?? '暂无作品描述'}</article>
          {work.media && work.media.length > 0 && <div className="mt-6"><MediaGallery media={work.media} /></div>}
        </Card>
        <CommentSection targetType="work" targetId={work.id} />
      </div>

      <aside className="sticky top-28 space-y-5">
        <Card className="author-card text-center">
          <Avatar size={88} src={work.authorAvatarUrl} className="mb-4 bg-gradient-to-br from-[#5B7CFF] to-[#FF7AC8] text-2xl font-black">
            {authorName.slice(0, 1).toUpperCase()}
          </Avatar>
          <h2 className="mb-2 text-xl font-black text-title">{authorName}</h2>
          <p className="leading-7 text-muted">{authorBio}</p>
          <div className="mt-5 grid grid-cols-3 gap-2 text-center text-xs">
            <span className="interactive-chip justify-center"><b>{latestWorks.length}</b>作品</span>
            <span className="interactive-chip justify-center"><b>{work.viewCount ?? 0}</b>浏览</span>
            <span className="interactive-chip justify-center"><b>{work.commentCount ?? 0}</b>评论</span>
          </div>
        </Card>

        <Card title={<span className="text-title">作品信息</span>}>
          <div className="space-y-3">
            <div className="rounded-2xl bg-white/55 px-4 py-3 text-sm font-semibold text-body dark-soft-block">分类：{work.categoryName ?? '未分类'}</div>
            <div className="rounded-2xl bg-white/55 px-4 py-3 text-sm font-semibold text-body dark-soft-block">年份：{work.year}</div>
            <div className="rounded-2xl bg-white/55 px-4 py-3 text-sm font-semibold text-body dark-soft-block">浏览：{work.viewCount ?? 0}</div>
          </div>
        </Card>

        <Card title={<span className="text-title">作者最新作品</span>}>
          <List
            dataSource={filteredLatestWorks}
            locale={{ emptyText: '暂无更多作品' }}
            renderItem={(item) => (
              <List.Item className="!px-0">
                <Link to={`/portfolio/${item.id}`} className="block rounded-2xl px-3 py-2 transition hover:bg-white/70">
                  <p className="mb-1 font-bold text-title">{item.title}</p>
                  <p className="text-xs text-muted">{item.categoryName ?? '作品'} · {dayjs(item.createdAt).format('YYYY-MM-DD')}</p>
                </Link>
              </List.Item>
            )}
          />
        </Card>
      </aside>
    </div>
  );
}
