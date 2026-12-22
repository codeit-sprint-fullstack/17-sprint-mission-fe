'use client';

import { useCallback, useRef, useState } from 'react';
import KebabIcon from '@/assets/images/icons/ic_kebab.svg';
import useClickOutside from '@/hooks/useClickOutside';
import styles from './KebabMenu.module.css';

// ⋮ 버튼을 누르면 "수정하기 / 삭제하기" 메뉴가 열립니다. (게시글, 댓글에서 같이 사용)
export default function KebabMenu({ onEdit, onDelete, label }) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);
  const close = useCallback(() => setIsOpen(false), []);
  useClickOutside(wrapperRef, close, isOpen);

  const select = (action) => {
    close();
    action();
  };

  return (
    <div className={styles.wrapper} ref={wrapperRef}>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={`${label} 메뉴 열기`}
        aria-expanded={isOpen}
      >
        <img src={KebabIcon.src} alt="" width={24} height={24} />
      </button>
      {isOpen && (
        <ul className={styles.menu}>
          <li>
            <button type="button" onClick={() => select(onEdit)}>수정하기</button>
          </li>
          <li>
            <button type="button" onClick={() => select(onDelete)}>삭제하기</button>
          </li>
        </ul>
      )}
    </div>
  );
}
