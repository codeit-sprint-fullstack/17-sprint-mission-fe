import { Suspense } from 'react';
import ProductsPage from '@/components/ProductsPage';

export const metadata = {
  title: '중고마켓 | 판다마켓',
  description: '판다마켓 중고마켓에서 판매 중인 상품을 검색하고 베스트 상품을 확인해보세요.',
};

export default function Page() {
  return (
    <Suspense
      fallback={
        <main className="market-main">
          <p className="state-message">상품을 불러오는 중이에요...</p>
        </main>
      }
    >
      <ProductsPage />
    </Suspense>
  );
}
