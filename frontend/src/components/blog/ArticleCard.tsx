import { Card, Tag } from 'antd';
import dayjs from 'dayjs';
import { Article } from '../../types/content';

interface ArticleCardProps {
  article: Article;
  onClick: (id: number) => void;
}

export function ArticleCard({ article, onClick }: ArticleCardProps) {
  return (
    <Card hoverable className="lift-card" onClick={() => onClick(article.id)}>
      {article.coverUrl && <img className="mb-5 h-44 w-full rounded-[22px] object-cover" src={article.coverUrl} alt={article.title} loading="lazy" />}
      <div className="mb-3 flex flex-wrap gap-2">
        <Tag color="geekblue">{article.categoryName ?? '未分类'}</Tag>
        <Tag color="magenta">{dayjs(article.createdAt).format('YYYY-MM-DD')}</Tag>
      </div>
      <h3 className="mb-3 text-xl font-black leading-7 text-title">{article.title}</h3>
      <p className="line-clamp-3 leading-7 text-body">{article.summary ?? '暂无摘要'}</p>
      <div className="mt-5 flex gap-3 text-xs text-muted">
        <span className="interactive-chip">浏览 {article.viewCount ?? 0}</span>
        <span className="interactive-chip">评论 {article.commentCount ?? 0}</span>
      </div>
    </Card>
  );
}
