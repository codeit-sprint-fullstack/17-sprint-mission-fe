import "../styles/header.css";

import Link from "next/link";

export default function Header() {
  return (
    <header>
      <div className="header-inner">
        <div className="header-left">
          <Link href="/" className="main-logo">
            <img src="/images/panda_logo.svg" alt="판다마켓" />
            <p className="main-title">판다마켓</p>
          </Link>

          {/* 추후 자유게시판 생성하고 연결할 예정 */}
          <Link href="/" className={"post-nav"}>
            자유게시판
          </Link>

          <Link href="/items" className={"market-nav"}>
            중고마켓
          </Link>
        </div>

        {/* 추후 로그인 페이지 만들면 연결하기 */}
        <Link href="/" className="header-login link-button">
          로그인
        </Link>
      </div>
    </header>
  );
}
