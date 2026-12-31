import { Suspense } from 'react';
import BoardsPage from '@/components/BoardsPage';

export const metadata = {
  title: '자유게시판 | 판다마켓',
  description: '판다마켓 자유게시판에서 최신 게시글과 베스트 게시글을 확인해보세요.',
};

export default function Page() {
  return (
    <Suspense
      fallback={
        <main className="boards-main">
          <p className="state-message">게시글을 불러오는 중이에요...</p>
        </main>
      }
    >
      <BoardsPage />
    </Suspense>
  );
}
