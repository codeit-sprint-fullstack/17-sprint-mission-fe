'use client';

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import {
  createComment,
  deleteArticle,
  deleteComment,
  getArticle,
  getComments,
  updateComment,
} from '@/lib/articles';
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

const COMMENT_LIMIT = 10;

export default function BoardDetailPage() {
  const router = useRouter();
  const params = useParams();
  const articleId = params?.id;
  const currentUser = useAuthUser();

  const [articleState, setArticleState] = useState({ key: null, article: null, error: '' });
  const [deletingArticle, setDeletingArticle] = useState(false);
  const [actionError, setActionError] = useState('');
  const [actionNeedsLogin, setActionNeedsLogin] = useState(false);

  const [comments, setComments] = useState([]);
  const [commentsLoading, setCommentsLoading] = useState(true);
  const [commentsError, setCommentsError] = useState('');
  const [nextCursor, setNextCursor] = useState(null);
  const [loadingMore, setLoadingMore] = useState(false);

  const [commentInput, setCommentInput] = useState('');
  const [commentSubmitting, setCommentSubmitting] = useState(false);
  const [commentError, setCommentError] = useState('');
  const [commentNeedsLogin, setCommentNeedsLogin] = useState(false);

  const loginHref = `/login?next=${encodeURIComponent(`/boards/${articleId || ''}`)}`;

  const fetchFirstComments = useCallback(async (id) => {
    setCommentsLoading(true);
    setCommentsError('');
    try {
      const data = await getComments(id, { limit: COMMENT_LIMIT });
      const list = Array.isArray(data?.list) ? data.list : [];
      setComments(list.map(normalizeComment).filter(Boolean));
      setNextCursor(data?.nextCursor ?? null);
    } catch (error) {
      setComments([]);
      setNextCursor(null);
      setCommentsError(error?.message || '댓글을 불러오지 못했어요.');
    } finally {
      setCommentsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!articleId) return undefined;
    let cancelled = false;
    getArticle(articleId)
      .then((data) => {
        if (cancelled) return;
        const normalized = normalizeArticle(data);
        setArticleState({ key: articleId, article: normalized, error: '' });
        if (normalized) fetchFirstComments(articleId);
      })
      .catch((error) => {
        if (cancelled) return;
        setArticleState({
          key: articleId,
          article: null,
          error: error?.message || '게시글을 불러오지 못했어요.',
        });
        setCommentsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [articleId, fetchFirstComments]);

  const loading = articleState.key !== articleId;
  const article = articleState.article;
  const loadError = articleState.error;

  const handleLoadMoreComments = async () => {
    if (nextCursor === null || nextCursor === undefined || loadingMore) return;
    setLoadingMore(true);
    setCommentsError('');
    try {
      const data = await getComments(articleId, { limit: COMMENT_LIMIT, cursor: nextCursor });
      const incoming = (Array.isArray(data?.list) ? data.list : [])
        .map(normalizeComment)
        .filter(Boolean);
      setComments((prev) => {
        const existingIds = new Set(prev.map((item) => item.id));
        return [...prev, ...incoming.filter((item) => !existingIds.has(item.id))];
      });
      setNextCursor(data?.nextCursor ?? null);
    } catch (error) {
      setCommentsError(error?.message || '댓글을 더 불러오지 못했어요.');
    } finally {
      setLoadingMore(false);
    }
  };

  const handleCreateComment = async (event) => {
    event.preventDefault();
    const content = commentInput.trim();
    if (!content || commentSubmitting) return;
    if (!getAccessToken()) {
      setCommentError('댓글을 등록하려면 로그인이 필요해요.');
      setCommentNeedsLogin(true);
      return;
    }
    setCommentSubmitting(true);
    setCommentError('');
    setCommentNeedsLogin(false);
    try {
      const created = normalizeComment(await createComment(articleId, content));
      if (created && created.id !== undefined) {
        setComments((prev) =>
          prev.some((item) => item.id === created.id) ? prev : [created, ...prev],
        );
      } else {
        await fetchFirstComments(articleId);
      }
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
    } finally {
      setCommentSubmitting(false);
    }
  };

  const handleUpdateComment = async (commentId, content) => {
    const raw = await updateComment(commentId, content);
    const updated = normalizeComment(raw);
    setComments((prev) =>
      prev.map((item) => {
        if (item.id !== commentId) return item;
        if (updated && updated.id === commentId) return { ...item, ...updated };
        return { ...item, content };
      }),
    );
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await deleteComment(commentId);
      setComments((prev) => prev.filter((item) => item.id !== commentId));
    } catch (error) {
      if (error?.status === 401) clearAuth();
      throw error;
    }
  };

  const handleDeleteArticle = async () => {
    if (deletingArticle) return;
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
    setDeletingArticle(true);
    setActionError('');
    setActionNeedsLogin(false);
    try {
      await deleteArticle(articleId);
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
      setDeletingArticle(false);
    }
  };

  if (loading) {
    return (
      <main className="detail-main">
        <p className="state-message">게시글을 불러오는 중이에요...</p>
      </main>
    );
  }

  if (loadError || !article) {
    return (
      <main className="detail-main">
        <div className="state-block">
          <p className="state-message error-message" role="alert">
            {loadError || '게시글을 찾을 수 없어요.'}
          </p>
          <Link href="/boards" className="btn btn-secondary">
            목록으로 돌아가기
          </Link>
        </div>
      </main>
    );
  }

  const writer = article.writer;
  const canSubmitComment = commentInput.trim().length > 0 && !commentSubmitting;
  const hasNext = nextCursor !== null && nextCursor !== undefined;
  const currentUserId = currentUser ? getItemId(currentUser) : undefined;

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
                disabled: deletingArticle,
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
            disabled={commentSubmitting}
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
              {commentSubmitting ? '등록 중...' : '등록'}
            </button>
          </div>
        </form>

        {commentsLoading ? (
          <p className="state-message">댓글을 불러오는 중이에요...</p>
        ) : (
          <>
            {comments.length > 0 ? (
              <ul className="comment-list">
                {comments.map((comment) => (
                  <CommentItem
                    key={comment.id}
                    comment={comment}
                    canManage={
                      Boolean(currentUserId !== undefined && comment.writer && getItemId(comment.writer) === currentUserId)
                    }
                    onUpdate={handleUpdateComment}
                    onDelete={handleDeleteComment}
                  />
                ))}
              </ul>
            ) : commentsError ? null : (
              <div className="comment-empty">
                <EmptyCommentIcon size={76} />
                <p className="comment-empty-text">
                  아직 댓글이 없어요,
                  <br />
                  지금 댓글을 달아보세요!
                </p>
              </div>
            )}

            {commentsError && (
              <p className="state-message error-message" role="alert">
                {commentsError}
              </p>
            )}

            {hasNext && (
              <div className="comment-more">
                <button
                  type="button"
                  className="btn btn-secondary btn-small"
                  onClick={handleLoadMoreComments}
                  disabled={loadingMore}
                >
                  {loadingMore ? '불러오는 중...' : '더보기'}
                </button>
              </div>
            )}
          </>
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
