import '@/styles/global.css';
import '@/styles/legacy.css';
import StyledComponentsRegistry from '@/lib/registry';
import Providers from './providers';

export const metadata = {
  title: '판다마켓',
  description: '일상의 모든 물건을 거래해 보세요',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <StyledComponentsRegistry>
          <Providers>{children}</Providers>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
