'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import KebabMenu from '@/components/board/KebabMenu';
import { deleteArticleAction } from '@/app/(main)/boards/actions';

// 게시글 제목 옆 ⋮ 메뉴: 수정하기는 수정 페이지로, 삭제하기는 서버 액션으로 지운 뒤 목록으로 갑니다.
export default function ArticleMenu({ id }) {
  const router = useRouter();
  const [, startTransition] = useTransition();

  const handleDelete = () => {
    if (!window.confirm('게시글을 삭제할까요?')) return;
    startTransition(() => deleteArticleAction(id));
  };

  return (
    <KebabMenu
      label="게시글"
      onEdit={() => router.push(`/boards/${id}/edit`)}
      onDelete={handleDelete}
    />
  );
}
