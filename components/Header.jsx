import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="h-15 border-b border-gray-200 bg-white md:h-17.5">
      <div className="mx-auto flex h-full max-w-300 items-center gap-2.5 px-4 md:gap-7 md:px-6">
        <Link href="/">
          <Image
            src="/images/pandamarket-logo.png"
            alt="판다마켓"
            width={153}
            height={51}
            loading="eager"
            className="h-auto w-24 md:w-38.25"
          />
        </Link>
        <nav className="flex gap-2.5 text-sm font-bold md:gap-6 md:text-base">
          <Link href="/articles">자유게시판</Link>
          <Link href="/items">중고마켓</Link>
        </nav>
        <Link
          href="/login"
          className="ml-auto shrink-0 rounded-lg bg-[#3692ff] px-3 py-2 text-sm font-bold text-white md:px-6 md:py-2.5 md:text-base"
        >
          로그인
        </Link>
      </div>
    </header>
  );
}