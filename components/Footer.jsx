import Image from 'next/image';
import Link from 'next/link';

const socials = [
  { file: 'facebook-logo.png', label: '페이스북', href: 'https://www.facebook.com/' },
  { file: 'twitter-logo.png', label: '트위터', href: 'https://x.com/' },
  { file: 'youtube-logo.png', label: '유튜브', href: 'https://www.youtube.com/' },
  { file: 'instagram-logo.png', label: '인스타그램', href: 'https://www.instagram.com/' },
];

export default function Footer() {
  return (
    <footer className="bg-[#111827] text-[#9ca3af]">
      <div className="mx-auto grid max-w-300 grid-cols-3 items-start gap-3 px-6 py-8 text-[13px]">
        <small className="text-[13px]">©codeit - 2024</small>
        <nav className="flex justify-center gap-6">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/faq">FAQ</Link>
        </nav>
        <div className="flex justify-end gap-3">
          {socials.map(({ file, label, href }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
              <Image src={`/images/${file}`} alt="" width={20} height={20} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
