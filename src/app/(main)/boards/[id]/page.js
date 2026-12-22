import { Suspense } from 'react';
import ArticleDetailPage from '@/views/ArticleDetailPage/ArticleDetailPage';

// 주소의 [id] 는 접속할 때 정해지므로(useParams) Suspense 로 감쌉니다. (Next.js 16 Cache Components 규칙)
export default function ArticlePage() {
  return (
    <Suspense fallback={null}>
      <ArticleDetailPage />
    </Suspense>
  );
}
