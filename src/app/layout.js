import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: {
    default: '판다마켓 자유게시판',
    template: '%s',
  },
  description: '판다마켓 자유게시판에서 게시글을 작성하고 댓글로 소통해보세요.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body>
        <div className="app-shell">
          <Header />
          <div className="app-content">{children}</div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
