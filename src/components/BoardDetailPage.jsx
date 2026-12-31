'use client';

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  useArticle,
  useArticleComments,
  useCreateArticleComment,
  useDeleteArticle,
  useDeleteArticleComment,
  useUpdateArticleComment,
} from '@/hooks/useArticles';
import { useMe } from '@/hooks/useUser';
import { getErrorMessage } from '@/lib/api';
import { clearAuth, getAccessToken } from '@/lib/auth';
import {
  DEFAULT_ARTICLE_IMAGE,
  DEFAULT_AVATAR_IMAGE,
  formatDate,
  getItemId,
  getLikeCount,
  getWriterNickname,
  normalizeArticle,
  normalizeComment,
  resolveAvatarImage,
} from '@/lib/format';
import { useAuthUser } from '@/lib/useAuth';
import CommentItem from './CommentItem';
import ImageWithFallback from './ImageWithFallback';
import KebabMenu from './KebabMenu';
import { ArrowLeftIcon, EmptyCommentIcon, HeartIcon } from './Icons';

export default function BoardDetailPage() {
  const router = useRouter();
  const params = useParams();
  const articleId = params?.id;

  const storedUser = useAuthUser();
  const { data: me } = useMe();
  const currentUser = me || storedUser;
  const currentUserId = currentUser ? getItemId(currentUser) : undefined;

  const articleQuery = useArticle(articleId);
  const commentsQuery = useArticleComments(articleId);

  const deleteArticleMutation = useDeleteArticle(articleId);
  const createCommentMutation = useCreateArticleComment(articleId);
  const updateCommentMutation = useUpdateArticleComment(articleId);
  const deleteCommentMutation = useDeleteArticleComment(articleId);

  const [actionError, setActionError] = useState('');
  const [actionNeedsLogin, setActionNeedsLogin] = useState(false);

  const [commentInput, setCommentInput] = useState('');
  const [commentError, setCommentError] = useState('');
  const [commentNeedsLogin, setCommentNeedsLogin] = useState(false);

  const loginHref = '/signin';

  if (articleQuery.isPending) {
    return (
      <main className="detail-main">
        <p className="state-message">게시글을 불러오는 중이에요...</p>
      </main>
    );
  }

  const article = normalizeArticle(articleQuery.data);

  if (articleQuery.isError || !article) {
    return (
      <main className="detail-main">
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
      </main>
    );
  }

  const commentPages = commentsQuery.data?.pages ?? [];
  const seenCommentIds = new Set();
  const comments = [];
  commentPages.forEach((page) => {
    (Array.isArray(page?.list) ? page.list : []).forEach((raw) => {
      const comment = normalizeComment(raw);
      if (comment && !seenCommentIds.has(comment.id)) {
        seenCommentIds.add(comment.id);
        comments.push(comment);
      }
    });
  });

  const handleCreateComment = async (event) => {
    event.preventDefault();
    const content = commentInput.trim();
    if (!content || createCommentMutation.isPending) return;
    if (!getAccessToken()) {
      setCommentError('댓글을 등록하려면 로그인이 필요해요.');
      setCommentNeedsLogin(true);
      return;
    }
    setCommentError('');
    setCommentNeedsLogin(false);
    try {
      await createCommentMutation.mutateAsync(content);
      setCommentInput('');
    } catch (error) {
      if (error?.status === 401) {
        clearAuth();
        setCommentError('로그인이 만료됐어요. 다시 로그인해주세요.');
        setCommentNeedsLogin(true);
      } else {
        setCommentError(error?.message || '댓글 등록에 실패했어요. 다시 시도해주세요.');
        setCommentNeedsLogin(false);
      }
    }
  };

  const handleUpdateComment = async (commentId, content) => {
    await updateCommentMutation.mutateAsync({ commentId, content });
  };

  const handleDeleteComment = async (commentId) => {
    await deleteCommentMutation.mutateAsync(commentId);
  };

  const handleDeleteArticle = async () => {
    if (deleteArticleMutation.isPending) return;
    if (!getAccessToken()) {
      setActionError('게시글을 삭제하려면 로그인이 필요해요.');
      setActionNeedsLogin(true);
      return;
    }
    if (
      typeof window !== 'undefined' &&
      !window.confirm('게시글을 삭제하시겠어요? 삭제한 글은 되돌릴 수 없어요.')
    ) {
      return;
    }
    setActionError('');
    setActionNeedsLogin(false);
    try {
      await deleteArticleMutation.mutateAsync();
      router.push('/boards');
    } catch (error) {
      if (error?.status === 401) {
        clearAuth();
        setActionError('로그인이 만료됐어요. 다시 로그인해주세요.');
        setActionNeedsLogin(true);
      } else {
        setActionError(error?.message || '게시글 삭제에 실패했어요. 다시 시도해주세요.');
        setActionNeedsLogin(false);
      }
    }
  };

  const writer = article.writer;
  const canSubmitComment = commentInput.trim().length > 0 && !createCommentMutation.isPending;

  return (
    <main className="detail-main">
      <header className="detail-header">
        <div className="detail-title-row">
          <h1 className="detail-title">{article.title}</h1>
          <KebabMenu
            label="게시글 메뉴"
            items={[
              { key: 'edit', label: '수정하기', href: `/boards/${articleId}/edit` },
              {
                key: 'delete',
                label: '삭제하기',
                danger: true,
                disabled: deleteArticleMutation.isPending,
                onClick: handleDeleteArticle,
              },
            ]}
          />
        </div>
        <div className="detail-meta-row">
          <ImageWithFallback
            className="meta-avatar meta-avatar-large"
            src={resolveAvatarImage(writer && writer.image)}
            fallback={DEFAULT_AVATAR_IMAGE}
            alt=""
            width="40"
            height="40"
          />
          <span className="meta-nickname">{getWriterNickname(writer)}</span>
          <span className="meta-date">{formatDate(article.createdAt)}</span>
          <span className="detail-meta-divider" aria-hidden="true">
            |
          </span>
          <span className="detail-likes-pill" aria-label={`좋아요 ${getLikeCount(article.likeCount)}개`}>
            <HeartIcon size={16} />
            <span>{getLikeCount(article.likeCount)}</span>
          </span>
        </div>
      </header>

      {actionError && (
        <p className="form-error error-message detail-action-error" role="alert">
          {actionError}
          {actionNeedsLogin && (
            <>
              {' '}
              <Link href={loginHref} className="inline-link">
                로그인하기
              </Link>
            </>
          )}
        </p>
      )}

      <div className="detail-divider" />

      <section className="detail-content">
        <p className="detail-text">{article.content}</p>
        {article.image && article.image !== DEFAULT_ARTICLE_IMAGE ? (
          <div className="detail-image">
            <ImageWithFallback
              src={article.image}
              fallback={DEFAULT_ARTICLE_IMAGE}
              alt="게시글 첨부 이미지"
            />
          </div>
        ) : null}
      </section>

      <section className="comments-section" aria-labelledby="comments-heading">
        <h2 id="comments-heading" className="comments-title">
          댓글달기
        </h2>

        <form className="comment-form" onSubmit={handleCreateComment}>
          <label className="visually-hidden" htmlFor="comment-input">
            댓글 내용
          </label>
          <textarea
            id="comment-input"
            className="form-input comment-textarea"
            placeholder="댓글을 입력해주세요."
            value={commentInput}
            onChange={(event) => setCommentInput(event.target.value)}
            rows={3}
            disabled={createCommentMutation.isPending}
          />
          <div className="comment-form-footer">
            {commentError ? (
              <p className="form-error error-message" role="alert">
                {commentError}
                {commentNeedsLogin && (
                  <>
                    {' '}
                    <Link href={loginHref} className="inline-link">
                      로그인하기
                    </Link>
                  </>
                )}
              </p>
            ) : (
              <span />
            )}
            <button type="submit" className="btn btn-primary comment-submit" disabled={!canSubmitComment}>
              {createCommentMutation.isPending ? '등록 중...' : '등록'}
            </button>
          </div>
        </form>

        {commentsQuery.isPending ? (
          <p className="state-message">댓글을 불러오는 중이에요...</p>
        ) : commentsQuery.isError ? (
          <div className="state-block">
            <p className="state-message error-message" role="alert">
              {getErrorMessage(commentsQuery.error, '댓글을 불러오지 못했어요.')}
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-small"
              onClick={() => commentsQuery.refetch()}
            >
              다시 시도
            </button>
          </div>
        ) : comments.length === 0 ? (
          <div className="comment-empty">
            <EmptyCommentIcon size={76} />
            <p className="comment-empty-text">
              아직 댓글이 없어요,
              <br /> 지금 댓글을 달아보세요!
            </p>
          </div>
        ) : (
          <ul className="comment-list">
            {comments.map((comment) => (
              <CommentItem
                key={comment.id}
                comment={comment}
                canManage={
                  currentUserId !== undefined &&
                  Boolean(comment.writer) &&
                  getItemId(comment.writer) === currentUserId
                }
                onUpdate={handleUpdateComment}
                onDelete={handleDeleteComment}
              />
            ))}
          </ul>
        )}

        {commentsQuery.isFetchNextPageError && (
          <p className="state-message error-message" role="alert">
            댓글을 더 불러오지 못했어요. 다시 시도해주세요.
          </p>
        )}

        {commentsQuery.hasNextPage && (
          <div className="comment-more">
            <button
              type="button"
              className="btn btn-secondary btn-small"
              onClick={() => commentsQuery.fetchNextPage()}
              disabled={commentsQuery.isFetchingNextPage}
            >
              {commentsQuery.isFetchingNextPage ? '불러오는 중...' : '더보기'}
            </button>
          </div>
        )}
      </section>

      <div className="detail-footer">
        <Link href="/boards" className="btn btn-primary detail-back-button">
          <span>목록으로 돌아가기</span>
          <ArrowLeftIcon size={18} />
        </Link>
      </div>
    </main>
  );
}
