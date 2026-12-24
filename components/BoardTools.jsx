'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Dropdown from './Dropdown';

function boardUrl(keyword, orderBy) {
  const query = new URLSearchParams();
  if (keyword) query.set('keyword', keyword);
  if (orderBy === 'like') query.set('orderBy', 'like');
  return query.size ? '/community?' + query : '/community';
}

export default function BoardTools({ keyword, orderBy }) {
  const [term, setTerm] = useState(keyword);
  const router = useRouter();
  const sort = orderBy === 'like' ? '좋아요순' : '최신순';

  function search(event) {
    event.preventDefault();
    setTerm(term.trim());
    router.push(boardUrl(term.trim(), orderBy));
  }

  return (
    <div className="tools">
      <form className="search" role="search" onSubmit={search}>
        <button aria-label="검색" />
        <input
          type="search" aria-label="게시글 제목 검색" placeholder="검색할 상품을 입력해주세요"
          value={term} onChange={event => setTerm(event.target.value)}
        />
        {(keyword || term) && (
          <button type="button" aria-label="검색 초기화" onClick={() => {
            setTerm('');
            router.push(boardUrl('', orderBy));
          }}>×</button>
        )}
      </form>
      <Dropdown label="정렬 기준" trigger={<span className="sort-label">{sort}</span>}>
        <Link href={boardUrl(keyword, 'recent')} scroll={false}>최신순</Link>
        <Link href={boardUrl(keyword, 'like')} scroll={false}>좋아요순</Link>
      </Dropdown>
    </div>
  );
}
