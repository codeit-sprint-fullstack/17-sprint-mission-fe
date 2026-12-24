import Image from 'next/image';
import Link from 'next/link';
import './globals.css';
import SectionNav from './section-nav';

export const metadata = { title: '판다마켓 | 자유게시판' };

const marketUrl = 'https://pandamarket-mission5-client.onrender.com';
const socialLinks = [
  ['facebook', 'Facebook', 'https://www.facebook.com/'],
  ['twitter', 'Twitter', 'https://twitter.com/'],
  ['youtube', 'YouTube', 'https://www.youtube.com/'],
  ['instagram', 'Instagram', 'https://www.instagram.com/'],
];

export default function RootLayout({ children }) {
  return <html lang="ko"><body>
    <header className="site-header"><nav aria-label="주 메뉴">
      <Link className="brand" href="/" aria-label="판다마켓 홈">
        <Image src="/brand/logo.png" width={153} height={51} alt="" />
        <span>판다마켓</span>
      </Link>
      <SectionNav />
      <a className="button login-link" href={marketUrl + '/login/index.html'}>로그인</a>
    </nav></header>
    {children}
    <footer className="site-footer"><div className="footer-inner">
      <small>©codeit - 2024</small>
      <nav className="footer-links" aria-label="서비스 안내">
        <Link href="/privacy">Privacy Policy</Link>
        <Link href="/faq">FAQ</Link>
      </nav>
      <nav className="social-links" aria-label="소셜 미디어">
        {socialLinks.map(([icon, name, url]) => (
          <a key={icon} href={url} target="_blank" rel="noreferrer">
            <Image src={'/brand/ic_' + icon + '.png'} width={20} height={20} alt={name} />
          </a>
        ))}
      </nav>
    </div></footer>
  </body></html>;
}