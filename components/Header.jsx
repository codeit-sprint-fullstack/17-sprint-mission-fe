import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="h-17.5 border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-full max-w-300 items-center gap-7 px-6">
        <Link href="/">
          <Image
            src="/images/pandamarket-logo.png"
            alt="판다마켓"
            width={153}
            height={51}
            loading="eager"
          />
        </Link>
        <nav className="flex gap-6 font-bold">
          <Link href="/articles">자유게시판</Link>
          <Link href="/items">중고마켓</Link>
        </nav>
        <Link
          href="/login"
          className="ml-auto rounded-lg bg-[#3692ff] px-6 py-2.5 font-bold text-white"
        >
          로그인
        </Link>
      </div>
    </header>
  );
}