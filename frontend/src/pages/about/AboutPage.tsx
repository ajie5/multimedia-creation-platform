import { Avatar, Card, Tag } from 'antd';
import { useAppSelector } from '../../store/hooks';

export function AboutPage() {
  const owner = useAppSelector((state) => state.site.owner);
  const displayUser = owner;

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
      <Card className="text-center h-fit">
        <Avatar size={120} src={displayUser?.avatarUrl} className="mb-5 bg-gradient-to-br from-[#5B7CFF] to-[#FF7AC8] text-4xl font-black">
          {displayUser?.username?.slice(0, 1).toUpperCase() ?? 'U'}
        </Avatar>
        <h2 className="mb-2 text-2xl font-black text-title">{displayUser?.username ?? '个人博主'}</h2>
        <p className="mb-4 text-muted">{displayUser?.email ?? ''}</p>
        <p className="leading-7 text-body">{displayUser?.bio ?? '热爱影像、设计与技术的个人创作者。'}</p>
      </Card>

      <div className="space-y-6">
        <Card title={<span className="text-title">关于{displayUser?.username ?? '个人博主'}</span>}>
          <p className="leading-8 text-body">
            你好，我是{displayUser?.username ?? '一名创作者'}。这个平台用于展示我的摄影、设计和视频作品，
            同时记录创作过程中的技术笔记和心得体会。
          </p>
          <p className="mt-4 leading-8 text-body">
            我相信好的作品不仅需要技术功底，更需要对生活的观察和对美的理解。
            每一个项目都是技术与创意的碰撞，希望你能在这里找到灵感和共鸣。
          </p>
        </Card>

        <Card title={<span className="text-title">技术栈</span>}>
          <div className="flex flex-wrap gap-2">
            {['React', 'TypeScript', 'Node.js', 'MySQL', 'Tailwind CSS', 'Ant Design', 'Vite', 'Docker'].map((skill) => (
              <Tag key={skill} className="text-sm px-3 py-1">{skill}</Tag>
            ))}
          </div>
        </Card>

        <Card title={<span className="text-title">联系方式</span>}>
          <div className="space-y-3 text-body">
            <p>邮箱：1759277918@qq.com</p>
            <p>GitHub：<a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-primary">github.com</a></p>
            <p>欢迎交流与合作。</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
