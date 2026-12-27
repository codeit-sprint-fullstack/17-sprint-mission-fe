'use client';

import { useTransition } from 'react';
import KebabMenu from '@/components/KebabMenu';
import { removeArticle } from '@/app/articles/actions';

// 상세 페이지 제목 옆의 ⋮ 메뉴: 수정하기, 삭제하기
export default function ArticleMenu({ articleId }) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    // 실수로 지우지 않게 한 번 더 묻는다.
    if (!window.confirm('게시글을 삭제할까요? 삭제하면 되돌릴 수 없어요.')) return;

    startTransition(async () => {
      // 성공하면 서버가 목록으로 이동시키고, 실패하면 { error }가 돌아온다.
      const result = await removeArticle(articleId);
      if (result?.error) window.alert(result.error);
    });
  }

  return (
    <KebabMenu
      label="게시글 메뉴"
      disabled={isPending}
      items={[
        { label: '수정하기', href: `/articles/${articleId}/edit` },
        { label: '삭제하기', onSelect: handleDelete },
      ]}
    />
  );
}
