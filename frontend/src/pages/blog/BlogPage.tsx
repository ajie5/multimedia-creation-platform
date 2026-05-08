import { useEffect, useState } from 'react';
import { Alert, Pagination, Spin } from 'antd';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { fetchCategories } from '../../api/categories';
import { ArticleCard } from '../../components/blog/ArticleCard';
import { FilterMenu, EmptyState } from '../../components/portfolio/FilterMenu';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchPostsThunk } from '../../store/slices/article_slice';
import { Category } from '../../types/content';

export function BlogPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [params, setParams] = useSearchParams();
  const [categories, setCategories] = useState<Category[]>([]);
  const { list, loading, error } = useAppSelector((state) => state.articles);

  const query = {
    page: Number(params.get('page') ?? 1),
    limit: 10,
    keyword: params.get('keyword') || undefined,
    category_id: params.get('category_id') ? Number(params.get('category_id')) : undefined,
    year: params.get('year') ? Number(params.get('year')) : undefined
  };

  useEffect(() => {
    fetchCategories('article').then(setCategories);
  }, []);

  useEffect(() => {
    dispatch(fetchPostsThunk(query));
  }, [dispatch, params.toString()]);

  return (
    <div>
      <h1 className="mb-2 text-3xl font-bold text-title">技术文章</h1>
      <p className="mb-6 text-muted">分享设计复盘、前后端开发和资源整理。</p>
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
          <div className="space-y-4">{list.items.map((article) => <ArticleCard key={article.id} article={article} onClick={(id) => navigate(`/blog/${id}`)} />)}</div>
          {list.total > query.limit && (
            <div className="mt-6 flex justify-center">
              <Pagination current={query.page} total={list.total} pageSize={query.limit} showSizeChanger={false} onChange={(p) => setParams(Object.fromEntries(Object.entries({ ...query, page: p }).filter(([, value]) => value)) as Record<string, string>)} />
            </div>
          )}
        </>
      ) : <EmptyState text="暂无文章，先写下第一篇创作记录吧！" />}
    </div>
  );
}
