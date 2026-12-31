'use client';

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import ArticleForm from '@/components/ArticleForm';
import { useArticle, useUpdateArticle } from '@/hooks/useArticles';
import { getErrorMessage } from '@/lib/api';
import { clearAuth, getAccessToken } from '@/lib/auth';
import { normalizeArticle } from '@/lib/format';
import { useIsLoggedIn } from '@/lib/useAuth';

export default function EditBoardPage() {
  const router = useRouter();
  const params = useParams();
  const articleId = params?.id;
  const loggedIn = useIsLoggedIn();

  const articleQuery = useArticle(articleId);
  const updateArticleMutation = useUpdateArticle(articleId);
  const [submitError, setSubmitError] = useState('');

  const article = normalizeArticle(articleQuery.data);

  const handleSubmit = async ({ title, content }) => {
    if (!getAccessToken()) {
      router.push('/signin');
      return;
    }
    setSubmitError('');
    try {
      await updateArticleMutation.mutateAsync({ title, content });
      router.push(`/boards/${articleId}`);
    } catch (error) {
      if (error?.status === 401) {
        clearAuth();
        router.push('/signin');
        return;
      }
      setSubmitError(error?.message || '게시글 수정에 실패했어요. 다시 시도해주세요.');
    }
  };

  const notice = !loggedIn ? (
    <div className="notice-banner" role="status">
      <p>게시글을 수정하려면 로그인이 필요해요.</p>
      <Link href="/signin" className="btn btn-primary btn-small">
        로그인하기
      </Link>
    </div>
  ) : null;

  return (
    <main className="form-page">
      {articleQuery.isPending ? (
        <>
          <div className="form-page-header">
            <h1 className="form-page-title">게시글 수정</h1>
          </div>
          {notice}
          <p className="state-message">게시글을 불러오는 중이에요...</p>
        </>
      ) : articleQuery.isError || !article ? (
        <>
          <div className="form-page-header">
            <h1 className="form-page-title">게시글 수정</h1>
          </div>
          {notice}
          <div className="state-block">
            <p className="state-message error-message" role="alert">
              {articleQuery.error?.status === 404
                ? '게시글을 찾을 수 없어요.'
                : getErrorMessage(articleQuery.error, '게시글을 불러오지 못했어요.')}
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
          submitting={updateArticleMutation.isPending}
          error={submitError}
        />
      )}
    </main>
  );
}
