'use client';

import { useState } from 'react';
import SubmitButton from '@/components/board/SubmitButton';
import styles from './ArticleFormPage.module.css';

// 게시글 등록 페이지와 수정 페이지가 같이 쓰는 화면입니다.
// action 은 서버 액션(등록: createArticleAction, 수정: updateArticleAction)이고, 저장 후 상세 페이지로 이동시킵니다.
export default function ArticleFormPage({ heading, action, defaultValues = {} }) {
  const [title, setTitle] = useState(defaultValues.title ?? '');
  const [content, setContent] = useState(defaultValues.content ?? '');

  // 모든 입력칸에 값이 있어야 '등록' 버튼이 활성화됩니다. (공백만 입력한 경우는 제외)
  const isValid = title.trim() !== '' && content.trim() !== '';

  return (
    <main className={styles.container}>
      <form action={action} className={styles.form}>
        <div className={styles.header}>
          <h1 className={styles.title}>{heading}</h1>
          <SubmitButton className={styles.submit} disabled={!isValid}>
            등록
          </SubmitButton>
        </div>

        <label className={styles.field}>
          <span className={styles.label}>*제목</span>
          <input
            name="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="제목을 입력해주세요"
          />
        </label>

        <label className={styles.field}>
          <span className={styles.label}>*내용</span>
          <textarea
            name="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="내용을 입력해주세요"
          />
        </label>
      </form>
    </main>
  );
}
