import { Suspense } from 'react';
import Header from '@/components/Layout/Header';

// 헤더가 있는 페이지들의 공통 레이아웃 (로그인/회원가입은 (auth) 그룹이라 헤더 없음)
// Header 는 현재 주소(usePathname)를 읽기 때문에 Suspense 로 감싸야 합니다. (Next.js 16 Cache Components 규칙)
export default function MainLayout({ children }) {
  return (
    <>
      <Suspense fallback={<header className="globalHeader" />}>
        <Header />
      </Suspense>
      <div className="withHeader">{children}</div>
    </>
  );
}
