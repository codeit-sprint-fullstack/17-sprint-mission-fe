'use client';

import { useState } from 'react';
import SubmitButton from '@/components/board/SubmitButton';
import { createCommentAction } from '@/app/(main)/boards/actions';
import styles from './ArticleDetailPage.module.css';

export default function CommentForm({ articleId }) {
  const [content, setContent] = useState('');

  // 서버 액션으로 등록한 뒤 입력칸을 비웁니다. 새 댓글은 서버가 목록을 다시 그려서 보여 줍니다.
  const submit = async (formData) => {
    try {
      await createCommentAction(articleId, formData);
      setContent('');
    } catch {
      alert('댓글을 등록하지 못했어요.');
    }
  };

  return (
    <form action={submit} className={styles.commentForm}>
      <label htmlFor="new-comment" className={styles.commentLabel}>
        댓글달기
      </label>
      <textarea
        id="new-comment"
        name="content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="댓글을 입력해주세요."
      />
      {/* 댓글 입력값이 있어야 '등록' 버튼 활성화 */}
      <SubmitButton className={styles.primaryButton} disabled={!content.trim()}>
        등록
      </SubmitButton>
    </form>
  );
}
