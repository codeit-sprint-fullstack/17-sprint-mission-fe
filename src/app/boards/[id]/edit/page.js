'use client';

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import ArticleForm from '@/components/ArticleForm';
import { getArticle, updateArticle } from '@/lib/articles';
import { clearAuth, getAccessToken } from '@/lib/auth';
import { normalizeArticle } from '@/lib/format';
import { useIsLoggedIn } from '@/lib/useAuth';

export default function EditBoardPage() {
  const router = useRouter();
  const params = useParams();
  const articleId = params?.id;
  const loggedIn = useIsLoggedIn();

  const [articleState, setArticleState] = useState({ key: null, article: null, error: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (!articleId) return undefined;
    let cancelled = false;
    getArticle(articleId)
      .then((data) => {
        if (cancelled) return;
        setArticleState({ key: articleId, article: normalizeArticle(data), error: '' });
      })
      .catch((error) => {
        if (cancelled) return;
        setArticleState({
          key: articleId,
          article: null,
          error: error?.message || '게시글을 불러오지 못했어요.',
        });
      });
    return () => {
      cancelled = true;
    };
  }, [articleId]);

  const loading = articleState.key !== articleId;
  const article = articleState.article;
  const loadError = articleState.error;
  const editPath = `/boards/${articleId}/edit`;

  const handleSubmit = async ({ title, content }) => {
    if (!getAccessToken()) {
      router.push(`/login?next=${encodeURIComponent(editPath)}`);
      return;
    }
    setSubmitting(true);
    setSubmitError('');
    try {
      await updateArticle(articleId, { title, content });
      router.push(`/boards/${articleId}`);
    } catch (error) {
      if (error?.status === 401) {
        clearAuth();
        router.push(`/login?next=${encodeURIComponent(editPath)}`);
        return;
      }
      setSubmitError(error?.message || '게시글 수정에 실패했어요. 다시 시도해주세요.');
    } finally {
      setSubmitting(false);
    }
  };

  const notice = !loggedIn ? (
    <div className="notice-banner" role="status">
      <p>게시글을 수정하려면 로그인이 필요해요.</p>
      <Link
        href={`/login?next=${encodeURIComponent(editPath)}`}
        className="btn btn-primary btn-small"
      >
        로그인하기
      </Link>
    </div>
  ) : null;

  return (
    <main className="form-page">
      {loading ? (
        <>
          <div className="form-page-header">
            <h1 className="form-page-title">게시글 수정</h1>
          </div>
          {notice}
          <p className="state-message">게시글을 불러오는 중이에요...</p>
        </>
      ) : loadError || !article ? (
        <>
          <div className="form-page-header">
            <h1 className="form-page-title">게시글 수정</h1>
          </div>
          {notice}
          <div className="state-block">
            <p className="state-message error-message" role="alert">
              {loadError || '게시글을 찾을 수 없어요.'}
            </p>
            <Link href="/boards" className="btn btn-secondary">
              목록으로 돌아가기
            </Link>
          </div>
        </>
      ) : (
        <ArticleForm
          key={article.id}
          mode="edit"
          heading="게시글 수정"
          notice={notice}
          initialValues={{ title: article.title || '', content: article.content || '' }}
          onSubmit={handleSubmit}
          submitting={submitting}
          error={submitError}
        />
      )}
    </main>
  );
}
