import { Button, Empty, Input, Select, Space } from 'antd';
import { Category } from '../../types/content';

interface FilterMenuProps {
  categories: Category[];
  keyword?: string;
  categoryId?: number;
  year?: number;
  onChange: (criteria: { keyword?: string; category_id?: number; year?: number }) => void;
}

export function FilterMenu({ categories, keyword, categoryId, year, onChange }: FilterMenuProps) {
  const years = [2026, 2025, 2024, 2023, 2022, 2021, 2020];

  return (
    <div className="glass-panel mb-8 p-4">
      <Space wrap className="w-full" size="middle">
        <Input.Search className="min-w-[240px]" placeholder="搜索关键词" defaultValue={keyword} onSearch={(value) => onChange({ keyword: value })} />
        <Select
          allowClear
          placeholder="分类"
          style={{ width: 170 }}
          value={categoryId}
          options={categories.map((category) => ({ label: category.name, value: category.id }))}
          onChange={(value) => onChange({ category_id: value })}
        />
        <Select
          allowClear
          placeholder="年份"
          style={{ width: 130 }}
          value={year}
          options={years.map((item) => ({ label: item, value: item }))}
          onChange={(value) => onChange({ year: value })}
        />
        <Button onClick={() => onChange({ keyword: undefined, category_id: undefined, year: undefined })}>重置筛选</Button>
      </Space>
    </div>
  );
}

export function EmptyState({ text }: { text: string }) {
  return <div className="glass-panel p-10"><Empty description={text} /></div>;
}
