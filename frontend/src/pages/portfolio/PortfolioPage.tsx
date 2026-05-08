import { useEffect, useState } from 'react';
import { Alert, Pagination, Spin } from 'antd';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { fetchCategories } from '../../api/categories';
import { FilterMenu, EmptyState } from '../../components/portfolio/FilterMenu';
import { WorkCard } from '../../components/portfolio/WorkCard';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchWorksThunk } from '../../store/slices/work_slice';
import { Category } from '../../types/content';

export function PortfolioPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [params, setParams] = useSearchParams();
  const [categories, setCategories] = useState<Category[]>([]);
  const { list, loading, error } = useAppSelector((state) => state.works);

  const query = {
    page: Number(params.get('page') ?? 1),
    limit: 12,
    keyword: params.get('keyword') || undefined,
    category_id: params.get('category_id') ? Number(params.get('category_id')) : undefined,
    year: params.get('year') ? Number(params.get('year')) : undefined
  };

  useEffect(() => {
    fetchCategories('work').then(setCategories);
  }, []);

  useEffect(() => {
    dispatch(fetchWorksThunk(query));
  }, [dispatch, params.toString()]);

  return (
    <div>
      <h1 className="mb-2 text-3xl font-bold text-title">作品集</h1>
      <p className="mb-6 text-muted">按分类、年份和关键词筛选图片与视频作品。</p>
      <FilterMenu
        categories={categories}
        keyword={query.keyword}
        categoryId={query.category_id}
        year={query.year}
        onChange={(criteria) => setParams(Object.fromEntries(Object.entries({ ...query, ...criteria, page: 1 }).filter(([, value]) => value)) as Record<string, string>)}
      />
      {error && <Alert className="mb-4" type="error" message={error} />}
      {loading ? <Spin /> : list?.items.length ? (
        <>
          <div className="card-grid">{list.items.map((work) => <WorkCard key={work.id} work={work} onClick={(id) => navigate(`/portfolio/${id}`)} />)}</div>
          {list.total > query.limit && (
            <div className="mt-6 flex justify-center">
              <Pagination current={query.page} total={list.total} pageSize={query.limit} showSizeChanger={false} onChange={(p) => setParams(Object.fromEntries(Object.entries({ ...query, page: p }).filter(([, value]) => value)) as Record<string, string>)} />
            </div>
          )}
        </>
      ) : <EmptyState text="暂无作品，快来上传你的第一件作品！" />}
    </div>
  );
}
