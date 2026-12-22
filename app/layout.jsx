import Footer from '@/components/Footer';
import Header from '@/components/Header';
import './globals.css';

export const metadata = {
  title: '판다마켓',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
