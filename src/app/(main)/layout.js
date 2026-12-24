import Header from '@/components/Layout/Header';

// 헤더가 있는 페이지들의 공통 레이아웃 (로그인/회원가입은 (auth) 그룹이라 헤더 없음)
export default function MainLayout({ children }) {
  return (
    <>
      <Header />
      <div className="withHeader">{children}</div>
    </>
  );
}
