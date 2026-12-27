'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { SORT_OPTIONS } from '@/lib/articleMeta';

export default function ArticleSortDropdown({ orderBy, keyword }) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  const current = SORT_OPTIONS.find((option) => option.value === orderBy) ?? SORT_OPTIONS[0];

  // 드롭다운 바깥을 누르면 닫는다.
  useEffect(() => {
    if (!isOpen) return;
    function handleClickOutside(event) {
      if (!wrapperRef.current?.contains(event.target)) setIsOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  function handleSelect(value) {
    setIsOpen(false);
    // 검색어는 그대로 두고 정렬만 바꿔서 주소를 이동한다.
    const query = new URLSearchParams({ orderBy: value });
    if (keyword) query.set('keyword', keyword);
    router.push(`/articles?${query}`);
  }

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={`정렬: ${current.label}`}
        className="flex h-10.5 w-10.5 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white text-base text-gray-800 md:w-32.5 md:justify-between md:px-5"
      >
        {/* 모바일에서는 글자를 숨기고 ▾ 아이콘만 보여준다 */}
        <span className="hidden md:inline">{current.label}</span>
        <span aria-hidden="true" className={`text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}>
          ▾
        </span>
      </button>
      {isOpen && (
        <ul
          role="listbox"
          className="absolute right-0 z-10 mt-2 w-32.5 overflow-hidden rounded-xl border border-gray-200 bg-white"
        >
          {SORT_OPTIONS.map((option) => (
            <li key={option.value} role="option" aria-selected={option.value === current.value}>
              <button
                type="button"
                onClick={() => handleSelect(option.value)}
                className="w-full px-5 py-2.5 text-center text-base text-gray-800 hover:bg-gray-50"
              >
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
