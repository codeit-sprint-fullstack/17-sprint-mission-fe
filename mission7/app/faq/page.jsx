import Link from 'next/link';

export const metadata = { title: 'FAQ | 판다마켓' };

export default function FaqPage() {
  return <main className="shell info-page">
    <h1>FAQ</h1>
    <section>
      <h2>게시글은 어떻게 등록하나요?</h2>
      <p>자유게시판에서 글쓰기를 누르고 제목과 내용을 입력한 뒤 등록을 누르세요.</p>
    </section>
    <section>
      <h2>게시글은 어떻게 찾나요?</h2>
      <p>검색창에 제목의 일부를 입력하고 돋보기를 누르거나 Enter 키를 누르세요.</p>
    </section>
    <section>
      <h2>중고 상품은 어디에서 보나요?</h2>
      <p>상단 메뉴의 중고마켓을 누르면 기존 판다마켓의 상품 목록이 열립니다.</p>
    </section>
    <Link className="button" href="/articles">자유게시판으로 돌아가기</Link>
  </main>;
}