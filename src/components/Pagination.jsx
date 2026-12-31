'use client';

import { ChevronLeftIcon, ChevronRightIcon } from './Icons';

function getPageWindow(currentPage, totalPages) {
  const size = Math.min(5, totalPages);
  let start = Math.max(1, currentPage - Math.floor(size / 2));
  const end = Math.min(totalPages, start + size - 1);
  start = Math.max(1, end - size + 1);
  const pages = [];
  for (let page = start; page <= end; page += 1) pages.push(page);
  return pages;
}

export default function Pagination({ page, totalPages, onChange, onPrefetchPage }) {
  if (!totalPages || totalPages <= 1) return null;
  const pages = getPageWindow(page, totalPages);
  const prefetch = (target) => {
    if (onPrefetchPage && target >= 1 && target <= totalPages) onPrefetchPage(target);
  };

  return (
    <nav className="pagination" aria-label="페이지 이동">
      <button
        type="button"
        className="pagination-arrow"
        onClick={() => onChange(page - 1)}
        onMouseEnter={() => prefetch(page - 1)}
        onFocus={() => prefetch(page - 1)}
        disabled={page <= 1}
        aria-label="이전 페이지"
      >
        <ChevronLeftIcon />
      </button>
      {pages.map((pageNumber) => (
        <button
          key={pageNumber}
          type="button"
          className={`pagination-page${pageNumber === page ? ' current' : ''}`}
          onClick={() => onChange(pageNumber)}
          onMouseEnter={() => {
            if (pageNumber !== page) prefetch(pageNumber);
          }}
          onFocus={() => {
            if (pageNumber !== page) prefetch(pageNumber);
          }}
          aria-current={pageNumber === page ? 'page' : undefined}
        >
          {pageNumber}
        </button>
      ))}
      <button
        type="button"
        className="pagination-arrow"
        onClick={() => onChange(page + 1)}
        onMouseEnter={() => prefetch(page + 1)}
        onFocus={() => prefetch(page + 1)}
        disabled={page >= totalPages}
        aria-label="다음 페이지"
      >
        <ChevronRightIcon />
      </button>
    </nav>
  );
}
