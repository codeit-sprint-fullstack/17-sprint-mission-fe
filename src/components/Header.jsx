'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { clearAuth } from '@/lib/auth';
import { resolveAvatarImage } from '@/lib/format';
import { useAuthUser } from '@/lib/useAuth';
import ImageWithFallback from './ImageWithFallback';

export default function Header() {
  const pathname = usePathname();
  const user = useAuthUser();

  const nextPath = pathname && !pathname.startsWith('/login') && !pathname.startsWith('/signup')
    ? pathname
    : '/boards';
  const loginHref = `/login?next=${encodeURIComponent(nextPath)}`;

  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="header-start">
          <Link href="/boards" className="brand" aria-label="판다마켓 홈">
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
              className={pathname && pathname.startsWith('/boards') ? 'active' : undefined}
              aria-current={pathname && pathname.startsWith('/boards') ? 'page' : undefined}
            >
              자유게시판
            </Link>
            <span className="primary-nav-item" aria-disabled="true" title="중고마켓은 준비 중이에요">
              중고마켓
            </span>
          </nav>
        </div>
        <div className="header-actions">
          {user ? (
            <div className="user-menu">
              <span className="user-avatar" aria-hidden="true">
                <ImageWithFallback
                  src={resolveAvatarImage(user.image)}
                  fallback="/images/default-avatar.svg"
                  alt=""
                  width="32"
                  height="32"
                />
              </span>
              <span className="user-nickname">{user.nickname || '회원'}</span>
              <button type="button" className="btn btn-ghost btn-small" onClick={clearAuth}>
                로그아웃
              </button>
            </div>
          ) : (
            <Link href={loginHref} className="btn btn-primary login-button">
              로그인
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
