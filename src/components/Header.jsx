'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import { useMe } from '@/hooks/useUser';
import { clearAuth } from '@/lib/auth';
import { resolveAvatarImage } from '@/lib/format';
import { useAuthUser, useIsLoggedIn } from '@/lib/useAuth';
import ImageWithFallback from './ImageWithFallback';
import { ChevronDownIcon } from './Icons';

export default function Header() {
  const pathname = usePathname() || '';
  const router = useRouter();
  const queryClient = useQueryClient();
  const loggedIn = useIsLoggedIn();
  const storedUser = useAuthUser();
  // 인가된 경우 GET /users/me로 최신 유저 정보를 가져온다.
  const { data: me } = useMe();
  const user = me || storedUser;

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handlePointerDown = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) setMenuOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleLogout = () => {
    setMenuOpen(false);
    clearAuth();
    // 로그인 사용자 기준으로 캐시된 데이터(내 정보, 좋아요 상태 등)를 비운다.
    queryClient.clear();
    router.push('/items');
  };

  const isBoardActive = pathname.startsWith('/boards') || pathname === '/addboard';
  const isMarketActive = pathname.startsWith('/items');

  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="header-start">
          <Link href="/items" className="brand" aria-label="판다마켓 홈">
            <ImageWithFallback
              className="brand-logo"
              src="/images/logo.svg"
              fallback="/images/logo.svg"
              alt="판다마켓 로고"
              width="40"
              height="40"
              loading="eager"
            />
            <span className="brand-text">판다마켓</span>
          </Link>
          <nav className="primary-nav" aria-label="주요 메뉴">
            <Link
              href="/boards"
              className={isBoardActive ? 'active' : undefined}
              aria-current={isBoardActive ? 'page' : undefined}
            >
              자유게시판
            </Link>
            <Link
              href="/items"
              className={isMarketActive ? 'active' : undefined}
              aria-current={isMarketActive ? 'page' : undefined}
            >
              중고마켓
            </Link>
          </nav>
        </div>

        <div className="header-actions">
          {loggedIn ? (
            <div className="user-menu" ref={menuRef}>
              <button
                type="button"
                className="user-menu-toggle"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                aria-label={`${user?.nickname || '회원'} 프로필 메뉴`}
              >
                <span className="user-avatar" aria-hidden="true">
                  <ImageWithFallback
                    src={resolveAvatarImage(user?.image)}
                    fallback="/images/default-avatar.svg"
                    alt=""
                    width="32"
                    height="32"
                  />
                </span>
                <span className="user-nickname">{user?.nickname || '회원'}</span>
                <ChevronDownIcon className="user-menu-chevron" size={16} />
              </button>

              {menuOpen ? (
                <ul className="user-dropdown" role="menu" aria-label="내 정보 메뉴">
                  <li className="user-dropdown-profile" role="none">
                    <span className="user-dropdown-name">{user?.nickname || '회원'}</span>
                    <span className="user-dropdown-desc">판다마켓 회원</span>
                  </li>
                  <li role="none">
                    <button
                      type="button"
                      role="menuitem"
                      className="user-dropdown-item"
                      onClick={handleLogout}
                    >
                      로그아웃
                    </button>
                  </li>
                </ul>
              ) : null}
            </div>
          ) : (
            <Link href="/signin" className="btn btn-primary login-button">
              로그인
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
