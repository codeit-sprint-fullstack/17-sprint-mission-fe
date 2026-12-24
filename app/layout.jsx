import Image from 'next/image';
import Link from 'next/link';
import 'pretendard/dist/web/variable/pretendardvariable.css';
import './globals.css';
import MarketLink from '@/components/MarketLink';

export const metadata = { title: '자유게시판 | 판다마켓' };

const social = [
  ['facebook', '페이스북'], ['twitter', '트위터'],
  ['youtube', '유튜브'], ['instagram', '인스타그램'],
];

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <header className="top">
          <div className="top-inner">
            <Link href="/community" className="logo" aria-label="판다마켓 홈">
              <picture>
                <source media="(max-width: 743px)" srcSet="/images/logo_mobile.png" />
                <Image loading="eager" src="/images/logo.svg" width={153} height={51} alt="판다마켓" unoptimized />
              </picture>
            </Link>
            <nav aria-label="주 메뉴">
              <Link href="/community" aria-current="page">자유게시판</Link>
              <MarketLink path="/items">중고마켓</MarketLink>
            </nav>
            <MarketLink path="/login" className="button">로그인</MarketLink>
          </div>
        </header>
        <main>{children}</main>
        <footer>
          <div className="foot-inner">
            <span>©codeit - 2024</span>
            <nav aria-label="이용 안내">
              <MarketLink path="/privacy">Privacy Policy</MarketLink>
              <MarketLink path="/faq">FAQ</MarketLink>
            </nav>
            <div className="social">
              {social.map(([site, label]) => (
                <a key={site} href={'https://www.' + site + '.com/'} target="_blank" rel="noreferrer">
                  <Image src={'/images/' + site + '-logo.svg'} alt={label} width={20} height={20} />
                </a>
              ))}
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
