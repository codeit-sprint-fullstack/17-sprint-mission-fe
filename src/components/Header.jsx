'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Logo from './Logo'
import './Header.css'

function Header() {
  const pathname = usePathname()

  return (
    <header className="header">
      <div className="header-inner">
        <nav className="header-nav">
          <Logo className="header-logo" />
          <ul className="header-menu">
            <li>
              <Link
                href="/boards"
                className={pathname === '/boards' ? 'active' : ''}
              >
                자유게시판
              </Link>
            </li>
            <li>
              <Link
                href="/items"
                className={pathname === '/items' ? 'active' : ''}
              >
                중고마켓
              </Link>
            </li>
          </ul>
        </nav>
        <button type="button" className="header-login">
          로그인
        </button>
      </div>
    </header>
  )
}

export default Header
