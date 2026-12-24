'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '@/assets/images/logo/logo.svg';
import './Header.css';

// 현재 주소가 href 로 시작하면 파란색으로 강조합니다. (react-router 의 NavLink 대신 usePathname 사용)
function NavItem({ href, isActive, children }) {
  return (
    <Link href={href} style={{ color: isActive ? 'var(--blue)' : undefined }}>
      {children}
    </Link>
  );
}

function Header() {
  const pathname = usePathname(); // 현재 경로 정보

  return (
    <header className="globalHeader">
      <div className="headerLeft">
        <Link href="/" className="headerLogo" aria-label="홈으로 이동">
          <img src={Logo.src} alt="판다마켓 로고" width="153" />
        </Link>

        <nav>
          <ul>
            <li>
              <NavItem href="/boards" isActive={pathname.startsWith('/boards')}>
                자유게시판
              </NavItem>
            </li>
            <li>
              {/* /registration 페이지에서도 '중고마켓' 링크 하이라이트 */}
              <NavItem
                href="/items"
                isActive={pathname.startsWith('/items') || pathname === '/registration'}
              >
                중고마켓
              </NavItem>
            </li>
          </ul>
        </nav>
      </div>

      <Link href="/login" className="loginLink button">
        로그인
      </Link>
    </header>
  );
}

export default Header;
