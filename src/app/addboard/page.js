'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import ArticleForm from '@/components/ArticleForm';
import { createArticle } from '@/lib/articles';
import { clearAuth, getAccessToken } from '@/lib/auth';
import { useIsLoggedIn } from '@/lib/useAuth';

export default function AddBoardPage() {
  const router = useRouter();
  const loggedIn = useIsLoggedIn();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async ({ title, content }) => {
    if (!getAccessToken()) {
      router.push('/login?next=%2Faddboard');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      const article = await createArticle({ title, content });
      const newId = article?.id;
      router.push(newId ? `/boards/${newId}` : '/boards');
    } catch (err) {
      if (err?.status === 401) {
        clearAuth();
        router.push('/login?next=%2Faddboard');
        return;
      }
      setError(err?.message || '게시글 등록에 실패했어요. 다시 시도해주세요.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="form-page">
      <div className="form-page-header">
        <h1 className="form-page-title">게시글 쓰기</h1>
      </div>

      {!loggedIn && (
        <div className="notice-banner" role="status">
          <p>게시글을 등록하려면 로그인이 필요해요.</p>
          <Link href="/login?next=%2Faddboard" className="btn btn-primary btn-small">
            로그인하기
          </Link>
        </div>
      )}

      <ArticleForm mode="create" onSubmit={handleSubmit} submitting={submitting} error={error} />
    </main>
  );
}
