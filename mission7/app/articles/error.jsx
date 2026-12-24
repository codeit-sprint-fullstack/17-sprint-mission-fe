'use client';

export default function ArticleError({ reset }) {
  return <main className="shell empty">
    <h1>게시글을 불러오지 못했습니다.</h1>
    <p>미션 6 API 서버의 실행 상태와 ARTICLES_API_URL 설정을 확인해 주세요.</p>
    <button className="button" onClick={() => reset()}>다시 시도</button>
  </main>;
}
