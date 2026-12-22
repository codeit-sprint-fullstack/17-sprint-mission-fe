'use client';

import { useCallback, useRef, useState } from 'react';
import SortIcon from '@/assets/images/icons/ic_sort.svg';
import useClickOutside from '@/hooks/useClickOutside';
import styles from './SortDropdown.module.css';

// 정렬 옵션: value 는 백엔드 orderBy 값입니다. ('recent' = 최신순, 빈 값 = 등록된 순서)
export const SORT_OPTIONS = [
  { value: 'recent', label: '최신순' },
  { value: '', label: '오래된순' },
];

export default function SortDropdown({ value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);
  const close = useCallback(() => setIsOpen(false), []);
  useClickOutside(wrapperRef, close, isOpen);

  const selected = SORT_OPTIONS.find((option) => option.value === value) ?? SORT_OPTIONS[0];

  return (
    <div className={styles.wrapper} ref={wrapperRef}>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={`정렬: ${selected.label}`}
        aria-expanded={isOpen}
      >
        {/* 태블릿/데스크톱: "최신순 ▼", 모바일: 정렬 아이콘만 */}
        <span className={styles.label}>{selected.label}</span>
        <span className={styles.arrow} aria-hidden="true">▼</span>
        <img className={styles.icon} src={SortIcon.src} alt="" width={24} height={24} />
      </button>
      {isOpen && (
        <ul className={styles.menu}>
          {SORT_OPTIONS.map((option) => (
            <li key={option.label}>
              <button
                type="button"
                onClick={() => {
                  onChange(option.value);
                  close();
                }}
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
