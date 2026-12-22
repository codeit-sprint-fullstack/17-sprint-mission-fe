import Image from "next/image";
import Link from "next/link";
import "./globals.css";
export const metadata = {
  title: "판다마켓 | 자유게시판",
  description: "판다마켓에서 중고 거래 이야기와 궁금한 점을 나눠보세요.",
};
export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <a className="skip-link" href="#main">
          본문 바로가기
        </a>
        <header className="header">
          <nav className="nav" aria-label="주 메뉴">
            <Link href="/articles" className="logo">
              <Image
                unoptimized
                src="/images/logo.svg"
                alt="판다마켓"
                width="153"
                height="52"
              />
            </Link>
            <Link href="/articles" className="nav-active">
              자유게시판
            </Link>
            <span className="nav-label">중고마켓</span>
            <span className="login-label">로그인</span>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer className="footer">
          <div className="footer-inner">
            <span className="copyright">©codeit - 2024</span>
            <div className="footer-links">
              <span>Privacy Policy</span>
              <span>FAQ</span>
            </div>
            <div className="socials" aria-label="소셜 미디어">
              {["facebook", "twitter", "youtube", "instagram"].map((name) => (
                <Image
                  unoptimized
                  key={name}
                  src={"/images/icons/" + name + ".svg"}
                  alt={name}
                  width="20"
                  height="20"
                />
              ))}
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
