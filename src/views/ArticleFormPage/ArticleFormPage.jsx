'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { createArticle, getArticle, updateArticle } from '@/api/articleApi';
import styles from './ArticleFormPage.module.css';

// 게시글 등록 페이지와 수정 페이지가 같이 쓰는 화면입니다.
// isEdit 이 true 면 기존 게시글을 불러와 채우고, '등록' 을 누르면 PATCH 로 수정합니다.
export default function ArticleFormPage({ isEdit = false }) {
  const router = useRouter();
  const { id } = useParams();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEdit) return;
    getArticle(id)
      .then((article) => {
        setTitle(article.title);
        setContent(article.content);
      })
      .catch(() => setError('게시글을 불러오지 못했어요.'));
  }, [isEdit, id]);

  // 요구사항: 모든 입력칸에 값이 있어야 '등록' 버튼이 활성화됩니다. (공백만 입력한 경우는 제외)
  const isValid = title.trim() !== '' && content.trim() !== '';

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!isValid || isSubmitting) return;

    setIsSubmitting(true);
    setError('');
    try {
      const body = { title: title.trim(), content: content.trim() };
      const article = isEdit ? await updateArticle(id, body) : await createArticle(body);
      router.push(`/boards/${article.id}`); // 요구사항: 등록 후 상세 페이지로 이동
    } catch {
      setError(isEdit ? '게시글을 수정하지 못했어요.' : '게시글을 등록하지 못했어요.');
      setIsSubmitting(false);
    }
  };

  return (
    <main className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.header}>
          <h1 className={styles.title}>{isEdit ? '게시글 수정하기' : '게시글 쓰기'}</h1>
          <button type="submit" className={styles.submit} disabled={!isValid || isSubmitting}>
            등록
          </button>
        </div>

        {error && <p className={styles.error}>{error}</p>}

        <label className={styles.field}>
          <span className={styles.label}>*제목</span>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="제목을 입력해주세요"
            maxLength={50}
          />
        </label>

        <label className={styles.field}>
          <span className={styles.label}>*내용</span>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="내용을 입력해주세요"
          />
        </label>
      </form>
    </main>
  );
}
