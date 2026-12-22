import { Suspense } from 'react';
import ArticleFormPage from '@/views/ArticleFormPage/ArticleFormPage';

export const metadata = { title: '게시글 수정 | 판다마켓' };

// 수정 페이지는 등록 페이지와 같은 화면(ArticleFormPage)을 수정 모드로 사용합니다.
export default function EditArticlePage() {
  return (
    <Suspense fallback={null}>
      <ArticleFormPage isEdit />
    </Suspense>
  );
}
