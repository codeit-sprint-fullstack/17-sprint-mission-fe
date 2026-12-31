'use client';

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useState } from 'react';
import {
  BEST_PRODUCT_PAGE_SIZE,
  PRODUCT_PAGE_SIZE,
  useBestProducts,
  useProducts,
} from '@/hooks/useProducts';
import { getErrorMessage } from '@/lib/api';
import { getProducts } from '@/lib/products';
import { queryKeys } from '@/lib/queryKeys';
import { STALE_TIME } from '@/lib/queryClient';
import Pagination from './Pagination';
import ProductCard from './ProductCard';
import SortDropdown, { PRODUCT_SORT_OPTIONS } from './SortDropdown';
import { SearchIcon } from './Icons';

const VALID_ORDER_BY = ['recent', 'favorite'];

function SearchForm({ initialKeyword, onSubmit }) {
  const [value, setValue] = useState(initialKeyword);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(value.trim());
  };

  return (
    <form className="search-form market-search" role="search" onSubmit={handleSubmit}>
      <span className="search-icon" aria-hidden="true">
        <SearchIcon size={20} />
      </span>
      <input
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="검색할 상품을 입력해주세요"
        aria-label="상품 검색"
      />
    </form>
  );
}

function BestProductsSkeleton() {
  return (
    <div className="product-grid product-grid-best" aria-hidden="true">
      {Array.from({ length: BEST_PRODUCT_PAGE_SIZE }).map((_, index) => (
        <div key={index} className="product-card product-card-skeleton">
          <span className="skeleton product-skeleton-image" />
          <span className="skeleton product-skeleton-name" />
          <span className="skeleton product-skeleton-price" />
        </div>
      ))}
    </div>
  );
}

function ProductListSkeleton() {
  return (
    <div className="product-grid" aria-hidden="true">
      {Array.from({ length: PRODUCT_PAGE_SIZE }).map((_, index) => (
        <div key={index} className="product-card product-card-skeleton">
          <span className="skeleton product-skeleton-image" />
          <span className="skeleton product-skeleton-name" />
          <span className="skeleton product-skeleton-price" />
        </div>
      ))}
    </div>
  );
}

export default function ProductsPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();

  const orderByParam = searchParams.get('orderBy');
  const orderBy = VALID_ORDER_BY.includes(orderByParam) ? orderByParam : 'recent';
  const keyword = (searchParams.get('keyword') || '').trim();
  const pageParam = Number.parseInt(searchParams.get('page') || '1', 10);
  const page = Number.isFinite(pageParam) && pageParam > 0 ? pageParam : 1;

  const bestQuery = useBestProducts();
  const listQuery = useProducts({
    page,
    pageSize: PRODUCT_PAGE_SIZE,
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

  const bestList = Array.isArray(bestQuery.data?.list) ? bestQuery.data.list : [];
  const list = Array.isArray(listQuery.data?.list) ? listQuery.data.list : [];
  const totalCount =
    typeof listQuery.data?.totalCount === 'number' && Number.isFinite(listQuery.data.totalCount)
      ? listQuery.data.totalCount
      : list.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / PRODUCT_PAGE_SIZE));

  useEffect(() => {
    if (!listQuery.data) return;
    const maxPage = Math.max(1, Math.ceil(totalCount / PRODUCT_PAGE_SIZE));
    if (page > maxPage) {
      const params = new URLSearchParams(searchParams.toString());
      if (maxPage === 1) params.delete('page');
      else params.set('page', String(maxPage));
      const queryString = params.toString();
      router.replace(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
    }
  }, [listQuery.data, page, totalCount, pathname, router, searchParams]);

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

  // 페이지 버튼에 호버/포커스하면 다음 페이지 상품 목록을 미리 받아 둔다(Prefetching).
  const prefetchPage = (targetPage) => {
    if (targetPage < 1 || targetPage > totalPages || targetPage === page) return;
    const params = { page: targetPage, pageSize: PRODUCT_PAGE_SIZE, orderBy, keyword };
    queryClient.prefetchQuery({
      queryKey: queryKeys.products.list(params),
      queryFn: () => getProducts(params),
      staleTime: STALE_TIME.short,
    });
  };

  const isRefreshing = listQuery.isFetching && !listQuery.isPending;

  return (
    <main className="market-main">
      <h1 className="visually-hidden">판다마켓 중고마켓</h1>

      <section className="best-section" aria-labelledby="best-products-heading">
        <h2 id="best-products-heading" className="section-title">
          베스트 상품
        </h2>
        {bestQuery.isPending ? (
          <BestProductsSkeleton />
        ) : bestQuery.isError ? (
          <div className="state-block">
            <p className="state-message error-message" role="alert">
              {getErrorMessage(bestQuery.error, '베스트 상품을 불러오지 못했어요.')}
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-small"
              onClick={() => bestQuery.refetch()}
            >
              다시 시도
            </button>
          </div>
        ) : bestList.length === 0 ? (
          <p className="state-message">아직 베스트 상품이 없어요.</p>
        ) : (
          <div className="product-grid product-grid-best">
            {bestList.map((product) => (
              <ProductCard key={product.id} product={product} variant="best" />
            ))}
          </div>
        )}
      </section>

      <section className="list-section" aria-labelledby="products-heading">
        <div className="market-toolbar">
          <div className="market-toolbar-title">
            <h2 id="products-heading" className="section-title market-title">
              판매 중인 상품
            </h2>
            {isRefreshing ? (
              <span className="refresh-indicator market-refresh" role="status">
                불러오는 중...
              </span>
            ) : null}
          </div>
          <SearchForm key={keyword} initialKeyword={keyword} onSubmit={handleSearchSubmit} />
          <Link href="/items/new" className="btn btn-primary market-register">
            상품 등록하기
          </Link>
          <SortDropdown
            className="market-sort"
            value={orderBy}
            options={PRODUCT_SORT_OPTIONS}
            onChange={handleSortChange}
          />
        </div>

        {listQuery.isPending ? (
          <ProductListSkeleton />
        ) : listQuery.isError ? (
          <div className="state-block">
            <p className="state-message error-message" role="alert">
              {getErrorMessage(listQuery.error, '상품을 불러오지 못했어요.')}
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-small"
              onClick={() => listQuery.refetch()}
            >
              다시 시도
            </button>
          </div>
        ) : list.length === 0 ? (
          <p className="state-message">
            {keyword
              ? `‘${keyword}’에 일치하는 상품이 없어요.`
              : '아직 등록된 상품이 없어요. 첫 상품을 등록해보세요!'}
          </p>
        ) : (
          <div className="product-grid" aria-busy={listQuery.isFetching}>
            {list.map((product) => (
              <ProductCard key={product.id} product={product} />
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
