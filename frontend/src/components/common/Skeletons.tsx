import { Card, Skeleton } from 'antd';

export function ArticleCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <Skeleton.Image className="!mb-4 !h-48 !w-full rounded-2xl" active />
      <Skeleton active paragraph={{ rows: 2 }} title={{ width: '70%' }} />
    </Card>
  );
}

export function WorkCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <Skeleton.Image className="!mb-4 !h-56 !w-full rounded-2xl" active />
      <Skeleton active paragraph={{ rows: 1 }} title={{ width: '60%' }} />
    </Card>
  );
}

export function DetailSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <Card>
        <Skeleton.Image className="!mb-6 !h-72 !w-full rounded-[28px]" active />
        <Skeleton active paragraph={{ rows: 8 }} title={{ width: '50%' }} />
      </Card>
      <div className="space-y-5">
        <Card>
          <Skeleton active avatar paragraph={{ rows: 2 }} />
        </Card>
        <Card>
          <Skeleton active paragraph={{ rows: 4 }} title={false} />
        </Card>
      </div>
    </div>
  );
}
