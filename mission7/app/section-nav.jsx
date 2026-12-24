'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function SectionNav() {
  const pathname = usePathname();
  return [
    ['/articles', '자유게시판'],
    ['/items', '중고마켓'],
  ].map(([path, label]) => {
    const active = pathname === path || pathname.startsWith(path + '/');
    return <Link key={path} href={path} className={active ? 'current' : undefined}
      aria-current={active ? 'page' : undefined}>{label}</Link>;
  });
}