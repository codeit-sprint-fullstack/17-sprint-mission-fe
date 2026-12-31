'use client';

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useState } from 'react';
import {
  ARTICLE_PAGE_SIZE,
  BEST_ARTICLE_PAGE_SIZE,
  useArticles,
  useBestArticles,
} from '@/hooks/useArticles';
import { getErrorMessage } from '@/lib/api';
import { getArticles } from '@/lib/articles';
import { queryKeys } from '@/lib/queryKeys';
import { STALE_TIME } from '@/lib/queryClient';
import ArticleCard from './ArticleCard';
import BestArticleCard from './BestArticleCard';
import Pagination from './Pagination';
import SortDropdown from './SortDropdown';
import { SearchIcon } from './Icons';

const VALID_ORDER_BY = ['recent', 'like'];

function SearchForm({ initialKeyword, onSubmit }) {
  const [value, setValue] = useState(initialKeyword);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(value.trim());
  };

  return (
    <form className="search-form" role="search" onSubmit={handleSubmit}>
      <span className="search-icon" aria-hidden="true">
        <SearchIcon size={20} />
      </span>
      <input
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="검색할 상품을 입력해주세요"
        aria-label="게시글 검색"
      />
    </form>
  );
}

function BestSkeleton() {
  return (
    <div className="best-grid" aria-hidden="true">
      {[0, 1, 2].map((item) => (
        <div key={item} className="best-card best-card-skeleton">
          <span className="skeleton skeleton-badge" />
          <span className="skeleton skeleton-title" />
          <span className="skeleton skeleton-image" />
          <span className="skeleton skeleton-meta" />
        </div>
      ))}
    </div>
  );
}

function ListSkeleton() {
  return (
    <div className="article-list" aria-hidden="true">
      {[0, 1, 2, 3].map((item) => (
        <div key={item} className="article-card article-card-skeleton">
          <span className="skeleton skeleton-title" />
          <span className="skeleton skeleton-thumb" />
          <span className="skeleton skeleton-meta" />
        </div>
      ))}
    </div>
  );
}

export default function BoardsPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();

  const orderByParam = searchParams.get('orderBy');
  const orderBy = VALID_ORDER_BY.includes(orderByParam) ? orderByParam : 'recent';
  const keyword = (searchParams.get('keyword') || '').trim();
  const pageParam = Number.parseInt(searchParams.get('page') || '1', 10);
  const page = Number.isFinite(pageParam) && pageParam > 0 ? pageParam : 1;

  const bestQuery = useBestArticles();
  const listQuery = useArticles({
    page,
    pageSize: ARTICLE_PAGE_SIZE,
    orderBy,
    keyword,
  });

  const updateQuery = useCallback(
    (changes) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(changes).forEach(([key, value]) => {
        if (value === undefined || value === null || value === '') params.delete(key);
        else params.set(key, String(value));
      });
      const queryString = params.toString();
      router.push(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  const articles = Array.isArray(listQuery.data?.list) ? listQuery.data.list : [];
  const totalCount =
    typeof listQuery.data?.totalCount === 'number' && Number.isFinite(listQuery.data.totalCount)
      ? listQuery.data.totalCount
      : articles.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / ARTICLE_PAGE_SIZE));

  useEffect(() => {
    if (!listQuery.data) return;
    const maxPage = Math.max(1, Math.ceil(totalCount / ARTICLE_PAGE_SIZE));
    if (page > maxPage) {
      const params = new URLSearchParams(searchParams.toString());
      if (maxPage === 1) params.delete('page');
      else params.set('page', String(maxPage));
      const queryString = params.toString();
      router.replace(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
    }
  }, [listQuery.data, page, totalCount, pathname, router, searchParams]);

  const bestArticles = Array.isArray(bestQuery.data?.list) ? bestQuery.data.list : [];

  const handleSearchSubmit = (nextKeyword) => {
    updateQuery({ keyword: nextKeyword, page: undefined });
  };

  const handleSortChange = (nextOrderBy) => {
    updateQuery({ orderBy: nextOrderBy === 'recent' ? undefined : nextOrderBy, page: undefined });
  };

  const handlePageChange = (nextPage) => {
    if (nextPage < 1 || nextPage > totalPages || nextPage === page) return;
    updateQuery({ page: nextPage === 1 ? undefined : nextPage });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // 페이지 버튼에 호버/포커스하면 다음 페이지 게시글 목록을 미리 받아 둔다(Prefetching).
  const prefetchPage = (targetPage) => {
    if (targetPage < 1 || targetPage > totalPages || targetPage === page) return;
    const params = { page: targetPage, pageSize: ARTICLE_PAGE_SIZE, orderBy, keyword };
    queryClient.prefetchQuery({
      queryKey: queryKeys.articles.list(params),
      queryFn: () => getArticles(params),
      staleTime: STALE_TIME.short,
    });
  };

  const isRefreshing = listQuery.isFetching && !listQuery.isPending;

  return (
    <main className="boards-main">
      <h1 className="visually-hidden">판다마켓 자유게시판</h1>

      <section className="best-section" aria-labelledby="best-heading">
        <h2 id="best-heading" className="section-title">
          베스트 게시글
        </h2>
        {bestQuery.isPending ? (
          <BestSkeleton />
        ) : bestQuery.isError ? (
          <p className="state-message error-message" role="alert">
            {getErrorMessage(bestQuery.error, '베스트 게시글을 불러오지 못했어요.')}
          </p>
        ) : bestArticles.length === 0 ? (
          <p className="state-message">아직 베스트 게시글이 없어요.</p>
        ) : (
          <div className="best-grid">
            {bestArticles.map((article) => (
              <BestArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </section>

      <section className="list-section" aria-labelledby="list-heading">
        <div className="list-header">
          <h2 id="list-heading" className="section-title">
            게시글
          </h2>
          <div className="list-header-actions">
            {isRefreshing ? (
              <span className="refresh-indicator" role="status">
                불러오는 중...
              </span>
            ) : null}
            <Link href="/addboard" className="btn btn-primary write-button">
              글쓰기
            </Link>
          </div>
        </div>

        <div className="list-controls">
          <SearchForm key={keyword} initialKeyword={keyword} onSubmit={handleSearchSubmit} />
          <SortDropdown value={orderBy} onChange={handleSortChange} />
        </div>

        {listQuery.isPending ? (
          <ListSkeleton />
        ) : listQuery.isError ? (
          <div className="state-block">
            <p className="state-message error-message" role="alert">
              {getErrorMessage(listQuery.error, '게시글을 불러오지 못했어요.')}
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-small"
              onClick={() => listQuery.refetch()}
            >
              다시 시도
            </button>
          </div>
        ) : articles.length === 0 ? (
          <p className="state-message">
            {keyword
              ? `‘${keyword}’가 포함된 게시글이 없어요.`
              : '아직 게시글이 없어요. 첫 게시글을 작성해보세요!'}
          </p>
        ) : (
          <div className="article-list" aria-busy={listQuery.isFetching}>
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}

        <Pagination
          page={page}
          totalPages={totalPages}
          onChange={handlePageChange}
          onPrefetchPage={prefetchPage}
        />
      </section>
    </main>
  );
}
