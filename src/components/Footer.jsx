import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <span className="copyright">© 2026 판다마켓</span>
        <div className="footer-links">
          <Link href="/boards">자유게시판</Link>
        </div>
      </div>
    </footer>
  );
}
