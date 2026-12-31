import Link from 'next/link';

export const metadata = { title: 'Privacy Policy | 판다마켓' };

export default function PrivacyPage() {
  return <main className="shell info-page">
    <h1>Privacy Policy</h1>
    <p>판다마켓 미션 7 자유게시판의 입력 및 외부 링크 안내입니다.</p>
    <section>
      <h2>게시글과 댓글</h2>
      <p>등록한 제목, 본문, 댓글은 게시판 서버에 저장되며 게시판 방문자가 볼 수 있습니다. 전화번호, 주소, 계정 정보 등 개인정보를 글에 입력하지 마세요.</p>
    </section>
    <section>
      <h2>외부 서비스</h2>
      <p>로그인과 중고마켓 링크는 기존 판다마켓 사이트를 엽니다. 소셜 링크는 각 서비스의 웹사이트를 새 탭에서 엽니다.</p>
    </section>
    <Link className="button" href="/articles">자유게시판으로 돌아가기</Link>
  </main>;
}