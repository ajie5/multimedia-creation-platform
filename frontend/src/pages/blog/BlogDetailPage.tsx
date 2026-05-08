import { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Avatar, Card, List, Spin, Tag } from 'antd';
import dayjs from 'dayjs';
import { CommentSection } from '../../components/comments/CommentSection';
import { MarkdownRenderer } from '../../components/blog/MarkdownRenderer';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchPostsThunk, fetchPostThunk } from '../../store/slices/article_slice';

export function BlogDetailPage() {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const article = useAppSelector((state) => state.articles.detail);
  const latestArticles = useAppSelector((state) => state.articles.list?.items ?? []);

  useEffect(() => {
    if (id) {
      dispatch(fetchPostThunk(Number(id)));
      dispatch(fetchPostsThunk({ page: 1, limit: 5 }));
    }
  }, [dispatch, id]);

  const headings = useMemo(() => {
    if (!article?.content) {
      return [];
    }

    return article.content
      .split('\n')
      .filter((line) => /^#{1,3}\s+/.test(line))
      .map((line) => line.replace(/^#{1,3}\s+/, '').trim());
  }, [article?.content]);

  if (!article) {
    return <Spin />;
  }

  const authorName = article.authorName ?? '个人博主';
  const authorBio = article.authorBio ?? '记录技术、影像与创作灵感的个人博客作者。';
  const filteredLatestArticles = latestArticles.filter((item) => item.id !== article.id).slice(0, 4);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
      <div className="space-y-6">
        <Card>
          {article.coverUrl && <img className="mb-6 h-72 w-full rounded-[28px] object-cover" src={article.coverUrl} alt={article.title} />}
          <Tag color="geekblue" className="mb-4">{article.categoryName ?? '文章'}</Tag>
          {article.tags && article.tags.length > 0 && (
            <div className="mb-4 flex flex-wrap gap-2">
              {article.tags.map((tag) => <Tag key={tag.id}>{tag.name}</Tag>)}
            </div>
          )}
          <h1 className="mb-3 text-3xl font-black leading-tight text-title md:text-5xl">{article.title}</h1>
          <p className="mb-8 text-muted">{dayjs(article.createdAt).format('YYYY-MM-DD')} · 浏览 {article.viewCount ?? 0} · 评论 {article.commentCount ?? 0}</p>
          <MarkdownRenderer content={article.content ?? ''} />
        </Card>
        <CommentSection targetType="article" targetId={article.id} />
      </div>

      <aside className="sticky top-28 space-y-5">
        <Card className="author-card text-center">
          <Avatar size={88} src={article.authorAvatarUrl} className="mb-4 bg-gradient-to-br from-[#5B7CFF] to-[#FF7AC8] text-2xl font-black">
            {authorName.slice(0, 1).toUpperCase()}
          </Avatar>
          <h2 className="mb-2 text-xl font-black text-title">{authorName}</h2>
          <p className="leading-7 text-muted">{authorBio}</p>
          <div className="mt-5 grid grid-cols-3 gap-2 text-center text-xs">
            <span className="interactive-chip justify-center"><b>{latestArticles.length}</b>文章</span>
            <span className="interactive-chip justify-center"><b>{article.viewCount ?? 0}</b>浏览</span>
            <span className="interactive-chip justify-center"><b>{article.commentCount ?? 0}</b>评论</span>
          </div>
        </Card>

        <Card title={<span className="text-title">文章目录</span>}>
          {headings.length > 0 ? (
            <div className="space-y-3">
              {headings.map((heading) => (
                <div key={heading} className="rounded-2xl bg-white/55 px-4 py-3 text-sm font-semibold text-body dark-soft-block">{heading}</div>
              ))}
            </div>
          ) : (
            <p className="text-muted">这篇文章暂无目录。</p>
          )}
        </Card>

        <Card title={<span className="text-title">作者最新文章</span>}>
          <List
            dataSource={filteredLatestArticles}
            locale={{ emptyText: '暂无更多文章' }}
            renderItem={(item) => (
              <List.Item className="!px-0">
                <Link to={`/blog/${item.id}`} className="block rounded-2xl px-3 py-2 transition hover:bg-white/70">
                  <p className="mb-1 font-bold text-title">{item.title}</p>
                  <p className="text-xs text-muted">{dayjs(item.createdAt).format('YYYY-MM-DD')}</p>
                </Link>
              </List.Item>
            )}
          />
        </Card>
      </aside>
    </div>
  );
}
