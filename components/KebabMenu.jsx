'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

// ⋮ 버튼과 메뉴. 게시글과 댓글이 같이 쓴다.
// items: [{ label, href }] 이면 링크, [{ label, onSelect }] 이면 버튼
export default function KebabMenu({ items, label = '메뉴', disabled = false }) {
  const [isOpen, setIsOpen] = useState(false);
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

  const itemClassName =
    'block w-full px-4 py-3 text-center text-base text-gray-500 hover:bg-gray-50';

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        disabled={disabled}
        aria-label={label}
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
          {items.map((item) => (
            <li key={item.label} role="none">
              {item.href ? (
                <Link href={item.href} role="menuitem" className={itemClassName}>
                  {item.label}
                </Link>
              ) : (
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setIsOpen(false);
                    item.onSelect();
                  }}
                  className={itemClassName}
                >
                  {item.label}
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
