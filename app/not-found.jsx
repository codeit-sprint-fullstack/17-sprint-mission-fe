import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="empty">
      <h1>페이지를 찾을 수 없어요.</h1>
      <p>삭제된 글이거나 주소가 잘못되었어요.</p>
      <Link className="button" href="/community">목록으로 돌아가기</Link>
    </div>
  );
}
