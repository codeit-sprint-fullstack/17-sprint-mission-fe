import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Providers from '@/components/Providers';

export const metadata = {
  title: {
    default: '판다마켓',
    template: '%s',
  },
  description: '믿을 수 있는 중고거래 플랫폼, 판다마켓에서 이웃과 따뜻한 거래를 나눠보세요.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body>
        <Providers>
          <div className="app-shell">
            <Header />
            <div className="app-content">{children}</div>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
