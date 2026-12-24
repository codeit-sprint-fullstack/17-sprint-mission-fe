'use client';

import Link from 'next/link';

export default function ErrorPage() {
  return (
    <div className="empty" role="alert">
      <h1>게시판을 불러오지 못했어요.</h1>
      <p>서버 연결을 확인하고 다시 시도해주세요.</p>
      <button className="button" onClick={() => window.location.reload()}>다시 시도</button>
      <Link className="return-link" href="/community">목록으로 돌아가기</Link>
    </div>
  );
}
