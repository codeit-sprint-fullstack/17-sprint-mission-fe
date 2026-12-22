'use client';

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { getArticles } from '@/lib/articles';
import ArticleCard from './ArticleCard';
import BestArticleCard from './BestArticleCard';
import Pagination from './Pagination';
import SortDropdown from './SortDropdown';
import { PlusIcon, SearchIcon } from './Icons';

const PAGE_SIZE = 10;
const BEST_PAGE_SIZE = 3;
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
        placeholder="검색할 키워드를 입력해주세요"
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

  const orderByParam = searchParams.get('orderBy');
  const orderBy = VALID_ORDER_BY.includes(orderByParam) ? orderByParam : 'recent';
  const keyword = (searchParams.get('keyword') || '').trim();
  const pageParam = Number.parseInt(searchParams.get('page') || '1', 10);
  const page = Number.isFinite(pageParam) && pageParam > 0 ? pageParam : 1;

  const [bestState, setBestState] = useState({ status: 'loading', articles: [], error: '' });

  const requestKey = `${orderBy}|${keyword}|${page}`;
  const [listState, setListState] = useState({
    key: null,
    articles: [],
    totalCount: 0,
    error: '',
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

  useEffect(() => {
    let cancelled = false;
    getArticles({ page: 1, pageSize: BEST_PAGE_SIZE, orderBy: 'recent' })
      .then((data) => {
        if (cancelled) return;
        setBestState({
          status: 'ready',
          articles: Array.isArray(data?.list) ? data.list : [],
          error: '',
        });
      })
      .catch((error) => {
        if (cancelled) return;
        setBestState({
          status: 'error',
          articles: [],
          error: error?.message || '베스트 게시글을 불러오지 못했어요.',
        });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    getArticles({ page, pageSize: PAGE_SIZE, orderBy, keyword })
      .then((data) => {
        if (cancelled) return;
        const list = Array.isArray(data?.list) ? data.list : [];
        const total =
          typeof data?.totalCount === 'number' && Number.isFinite(data.totalCount)
            ? data.totalCount
            : list.length;
        setListState({ key: requestKey, articles: list, totalCount: total, error: '' });

        const maxPage = Math.max(1, Math.ceil(total / PAGE_SIZE));
        if (page > maxPage) {
          const params = new URLSearchParams(window.location.search);
          if (maxPage === 1) params.delete('page');
          else params.set('page', String(maxPage));
          const queryString = params.toString();
          router.replace(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
        }
      })
      .catch((error) => {
        if (cancelled) return;
        setListState({
          key: requestKey,
          articles: [],
          totalCount: 0,
          error: error?.message || '게시글을 불러오지 못했어요.',
        });
      });
    return () => {
      cancelled = true;
    };
  }, [orderBy, keyword, page, requestKey, router, pathname]);

  const listLoading = listState.key !== requestKey;
  const articles = listState.articles;
  const totalCount = listState.totalCount;
  const totalPages = Math.max(1, Math.ceil((listLoading ? 0 : totalCount) / PAGE_SIZE));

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

  return (
    <main className="boards-main">
      <h1 className="visually-hidden">판다마켓 자유게시판</h1>

      <section className="best-section" aria-labelledby="best-heading">
        <h2 id="best-heading" className="section-title">
          베스트 게시글
        </h2>
        {bestState.status === 'loading' ? (
          <BestSkeleton />
        ) : bestState.status === 'error' ? (
          <p className="state-message error-message" role="alert">
            {bestState.error}
          </p>
        ) : bestState.articles.length === 0 ? (
          <p className="state-message">아직 베스트 게시글이 없어요.</p>
        ) : (
          <div className="best-grid">
            {bestState.articles.map((article) => (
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
          <Link href="/addboard" className="btn btn-primary write-button">
            <PlusIcon size={16} />
            글쓰기
          </Link>
        </div>

        <div className="list-controls">
          <SearchForm key={keyword} initialKeyword={keyword} onSubmit={handleSearchSubmit} />
          <SortDropdown value={orderBy} onChange={handleSortChange} />
        </div>

        {listLoading ? (
          <ListSkeleton />
        ) : listState.error ? (
          <p className="state-message error-message" role="alert">
            {listState.error}
          </p>
        ) : articles.length === 0 ? (
          <p className="state-message">
            {keyword
              ? `‘${keyword}’가 포함된 게시글이 없어요.`
              : '아직 게시글이 없어요. 첫 게시글을 작성해보세요!'}
          </p>
        ) : (
          <div className="article-list">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}

        <Pagination page={page} totalPages={totalPages} onChange={handlePageChange} />
      </section>
    </main>
  );
}
