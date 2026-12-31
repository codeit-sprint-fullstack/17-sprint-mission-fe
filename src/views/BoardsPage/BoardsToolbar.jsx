'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import SortDropdown from '@/components/board/SortDropdown';
import SearchIcon from '@/assets/images/icons/ic_search.svg';
import styles from './BoardsPage.module.css';

// 검색어·정렬을 주소로 만듭니다. 기본값(빈 검색어, 최신순)은 주소에서 뺍니다.
function boardsUrl({ keyword, orderBy }) {
  const params = new URLSearchParams();
  if (keyword) params.set('keyword', keyword);
  if (orderBy !== 'recent') params.set('orderBy', orderBy);
  const query = params.toString();
  return query ? `/boards?${query}` : '/boards';
}

// 검색창과 정렬 버튼. 값이 바뀌면 주소를 바꾸고, 서버가 새 목록을 그려 줍니다.
export default function BoardsToolbar({ keyword, orderBy }) {
  const router = useRouter();
  const [word, setWord] = useState(keyword);

  useEffect(() => {
    const nextKeyword = word.trim();
    if (nextKeyword === keyword) return;
    // 글자를 칠 때마다 요청하지 않도록, 입력이 0.3초 멈추면 주소를 바꿉니다.
    const timer = setTimeout(() => {
      router.replace(boardsUrl({ keyword: nextKeyword, orderBy }), { scroll: false });
    }, 300);
    return () => clearTimeout(timer);
  }, [word, keyword, orderBy, router]);

  return (
    <div className={styles.toolbar}>
      <label className={styles.search}>
        <img src={SearchIcon.src} alt="" width={24} height={24} />
        <input
          value={word}
          onChange={(e) => setWord(e.target.value)}
          placeholder="검색할 게시글을 입력해주세요"
          aria-label="게시글 검색"
        />
      </label>
      <SortDropdown
        value={orderBy}
        onChange={(value) =>
          router.replace(boardsUrl({ keyword: word.trim(), orderBy: value }), { scroll: false })
        }
      />
    </div>
  );
}
