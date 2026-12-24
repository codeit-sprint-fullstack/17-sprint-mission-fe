'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, useTransition } from 'react';
import { removeArticle } from '@/app/articles/actions';

// 상세 페이지 제목 옆의 ⋮ 메뉴: 수정하기, 삭제하기
export default function ArticleMenu({ articleId }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const wrapperRef = useRef(null);

  // 메뉴 바깥을 누르면 닫는다.
  useEffect(() => {
    if (!isOpen) return;
    function handleClickOutside(event) {
      if (!wrapperRef.current?.contains(event.target)) setIsOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  function handleDelete() {
    setIsOpen(false);
    // 실수로 지우지 않게 한 번 더 묻는다.
    if (!window.confirm('게시글을 삭제할까요? 삭제하면 되돌릴 수 없어요.')) return;

    startTransition(async () => {
      // 성공하면 서버가 목록으로 이동시키고, 실패하면 { error }가 돌아온다.
      const result = await removeArticle(articleId);
      if (result?.error) window.alert(result.error);
    });
  }

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        disabled={isPending}
        aria-label="게시글 메뉴"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        className="flex size-6 items-center justify-center text-xl leading-none text-gray-400 hover:text-gray-600 disabled:opacity-50"
      >
        ⋮
      </button>
      {isOpen && (
        <ul
          role="menu"
          className="absolute right-0 z-10 mt-2 w-35 overflow-hidden rounded-lg border border-gray-200 bg-white"
        >
          <li role="none">
            <Link
              href={`/articles/${articleId}/edit`}
              role="menuitem"
              className="block px-4 py-3 text-center text-base text-gray-500 hover:bg-gray-50"
            >
              수정하기
            </Link>
          </li>
          <li role="none">
            <button
              type="button"
              role="menuitem"
              onClick={handleDelete}
              className="w-full px-4 py-3 text-center text-base text-gray-500 hover:bg-gray-50"
            >
              삭제하기
            </button>
          </li>
        </ul>
      )}
    </div>
  );
}
