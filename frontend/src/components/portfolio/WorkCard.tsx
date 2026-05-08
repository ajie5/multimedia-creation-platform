import { Card, Tag } from 'antd';
import { Work } from '../../types/content';

interface WorkCardProps {
  work: Work;
  onClick: (id: number) => void;
}

export function WorkCard({ work, onClick }: WorkCardProps) {
  return (
    <Card
      hoverable
      className="lift-card"
      onClick={() => onClick(work.id)}
      cover={work.coverUrl ? <img className="h-56 w-full object-cover" src={work.coverUrl} alt={work.title} loading="lazy" /> : undefined}
    >
      <div className="mb-3 flex flex-wrap gap-2">
        <Tag color="blue">{work.categoryName ?? '未分类'}</Tag>
        <Tag color="purple">{work.year}</Tag>
      </div>
      <h3 className="mb-2 text-xl font-black text-title">{work.title}</h3>
      {work.description && <p className="line-clamp-3 text-sm leading-6 text-muted">{work.description}</p>}
      <div className="mt-5 flex gap-3 text-xs text-muted">
        <span className="interactive-chip">浏览 {work.viewCount ?? 0}</span>
        <span className="interactive-chip">评论 {work.commentCount ?? 0}</span>
      </div>
    </Card>
  );
}
