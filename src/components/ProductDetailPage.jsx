'use client';

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  useAddFavorite,
  useCreateProductComment,
  useDeleteProduct,
  useDeleteProductComment,
  useProduct,
  useProductComments,
  useRemoveFavorite,
  useUpdateProductComment,
} from '@/hooks/useProducts';
import { useMe } from '@/hooks/useUser';
import { getErrorMessage } from '@/lib/api';
import { getAccessToken } from '@/lib/auth';
import {
  DEFAULT_AVATAR_IMAGE,
  DEFAULT_PRODUCT_IMAGE,
  formatPrice,
  getItemId,
  getProductImage,
  normalizeComment,
  normalizeProduct,
} from '@/lib/format';
import { useAuthUser, useIsLoggedIn } from '@/lib/useAuth';
import CommentItem from './CommentItem';
import ImageWithFallback from './ImageWithFallback';
import KebabMenu from './KebabMenu';
import Modal from './Modal';
import { ArrowLeftIcon, EmptyCommentIcon, HeartIcon } from './Icons';

export default function ProductDetailPage() {
  const router = useRouter();
  const params = useParams();
  const itemId = params?.itemId;

  const loggedIn = useIsLoggedIn();
  const storedUser = useAuthUser();
  const { data: me } = useMe();
  const currentUser = me || storedUser;

  const productQuery = useProduct(itemId, { enabled: loggedIn });
  const commentsQuery = useProductComments(itemId, { enabled: loggedIn });

  const addFavorite = useAddFavorite(itemId);
  const removeFavorite = useRemoveFavorite(itemId);
  const deleteProductMutation = useDeleteProduct();
  const createComment = useCreateProductComment(itemId);
  const updateCommentMutation = useUpdateProductComment(itemId);
  const deleteCommentMutation = useDeleteProductComment(itemId);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [actionError, setActionError] = useState('');

  const [commentInput, setCommentInput] = useState('');
  const [commentError, setCommentError] = useState('');
  const [commentNeedsLogin, setCommentNeedsLogin] = useState(false);

  // 인가되지 않은 사용자는 로그인 페이지로 이동한다.
  const isUnauthorized = productQuery.error?.status === 401;
  useEffect(() => {
    if (isUnauthorized || (!loggedIn && !getAccessToken())) router.replace('/signin');
  }, [isUnauthorized, loggedIn, router]);

  if (!loggedIn) {
    return (
      <main className="product-detail-main">
        <p className="state-message">상품을 불러오는 중이에요...</p>
      </main>
    );
  }

  if (productQuery.isPending) {
    return (
      <main className="product-detail-main">
        <div className="product-detail product-detail-skeleton" aria-hidden="true">
          <span className="skeleton product-detail-skeleton-image" />
          <div className="product-detail-skeleton-info">
            <span className="skeleton product-skeleton-name" />
            <span className="skeleton product-skeleton-price" />
            <span className="skeleton product-skeleton-line" />
            <span className="skeleton product-skeleton-line" />
            <span className="skeleton product-skeleton-line short" />
          </div>
        </div>
        <p className="visually-hidden" role="status">
          상품을 불러오는 중이에요...
        </p>
      </main>
    );
  }

  const product = normalizeProduct(productQuery.data);

  if (productQuery.isError || !product) {
    const status = productQuery.error?.status;
    return (
      <main className="product-detail-main">
        <div className="state-block">
          <p className="state-message error-message" role="alert">
            {status === 404
              ? '상품을 찾을 수 없어요.'
              : getErrorMessage(productQuery.error, '상품을 불러오지 못했어요.')}
          </p>
          <div className="detail-error-actions">
            {status !== 404 && status !== 401 ? (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => productQuery.refetch()}
              >
                다시 시도
              </button>
            ) : null}
            <Link href="/items" className="btn btn-primary">
              목록으로 돌아가기
            </Link>
          </div>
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

  const currentUserId = currentUser ? getItemId(currentUser) : undefined;
  const isOwner = currentUserId !== undefined && product.ownerId === currentUserId;
  const favoritePending = addFavorite.isPending || removeFavorite.isPending;

  const handleBack = () => router.push('/items');

  const handleToggleFavorite = async () => {
    if (!loggedIn) {
      router.push('/signin');
      return;
    }
    if (favoritePending) return;
    setActionError('');
    try {
      if (product.isFavorite) await removeFavorite.mutateAsync();
      else await addFavorite.mutateAsync();
    } catch (error) {
      if (error?.status === 401) {
        router.replace('/signin');
        return;
      }
      setActionError(error?.message || '좋아요 처리에 실패했어요. 다시 시도해주세요.');
    }
  };

  const handleConfirmDelete = async () => {
    if (deleteProductMutation.isPending) return;
    setActionError('');
    try {
      await deleteProductMutation.mutateAsync(itemId);
      setDeleteModalOpen(false);
      router.push('/items');
    } catch (error) {
      setDeleteModalOpen(false);
      if (error?.status === 401) {
        router.replace('/signin');
        return;
      }
      setActionError(error?.message || '상품 삭제에 실패했어요. 다시 시도해주세요.');
    }
  };

  const handleCreateComment = async (event) => {
    event.preventDefault();
    const content = commentInput.trim();
    if (!content || createComment.isPending) return;
    if (!loggedIn) {
      setCommentError('댓글을 등록하려면 로그인이 필요해요.');
      setCommentNeedsLogin(true);
      return;
    }
    setCommentError('');
    setCommentNeedsLogin(false);
    try {
      await createComment.mutateAsync(content);
      setCommentInput('');
    } catch (error) {
      if (error?.status === 401) {
        setCommentError('로그인이 만료됐어요. 다시 로그인해주세요.');
        setCommentNeedsLogin(true);
        return;
      }
      setCommentError(error?.message || '댓글 등록에 실패했어요. 다시 시도해주세요.');
    }
  };

  const handleUpdateComment = async (commentId, content) => {
    await updateCommentMutation.mutateAsync({ commentId, content });
  };

  const handleDeleteComment = async (commentId) => {
    await deleteCommentMutation.mutateAsync(commentId);
  };

  const canSubmitComment = commentInput.trim().length > 0 && !createComment.isPending;

  const ownerMenuItems = isOwner
    ? [
        { key: 'edit', label: '수정하기', href: `/items/${itemId}/edit` },
        {
          key: 'delete',
          label: '삭제하기',
          danger: true,
          disabled: deleteProductMutation.isPending,
          onClick: () => setDeleteModalOpen(true),
        },
      ]
    : [];

  return (
    <main className="product-detail-main">
      <div className="product-detail-topbar">
        <button
          type="button"
          className="product-back-icon"
          onClick={handleBack}
          aria-label="목록으로 돌아가기"
        >
          <ArrowLeftIcon size={24} />
        </button>
      </div>

      <article className="product-detail">
        <div className="product-detail-gallery">
          <div className="product-detail-image">
            <ImageWithFallback
              src={getProductImage(product)}
              fallback={DEFAULT_PRODUCT_IMAGE}
              alt={product.name}
              width="600"
              height="600"
              loading="eager"
            />
          </div>
          {product.images.length > 1 ? (
            <ul className="product-detail-thumbs" aria-label="상품 이미지 목록">
              {product.images.map((src, index) => (
                <li key={`${src}-${index}`}>
                  <ImageWithFallback
                    src={src}
                    fallback={DEFAULT_PRODUCT_IMAGE}
                    alt={`${product.name} 이미지 ${index + 1}`}
                    width="80"
                    height="80"
                  />
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="product-detail-info">
          <div className="product-detail-heading">
            <h1 className="product-detail-name">{product.name}</h1>
            <KebabMenu label="상품 메뉴" items={ownerMenuItems} />
          </div>
          <p className="product-detail-price">{formatPrice(product.price)}원</p>

          {actionError ? (
            <p className="form-error error-message detail-action-error" role="alert">
              {actionError}
            </p>
          ) : null}

          <div className="product-detail-divider" />

          <section className="product-detail-section" aria-labelledby="product-desc-heading">
            <h2 id="product-desc-heading" className="product-detail-label">
              상품 소개
            </h2>
            <p className="product-detail-description">
              {product.description || '상품 소개가 없어요.'}
            </p>
          </section>

          <section className="product-detail-section" aria-labelledby="product-tags-heading">
            <h2 id="product-tags-heading" className="product-detail-label">
              상품 태그
            </h2>
            {product.tags.length > 0 ? (
              <ul className="product-tags">
                {product.tags.map((tag) => (
                  <li key={tag} className="product-tag">
                    #{tag}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="product-detail-empty">등록된 태그가 없어요.</p>
            )}
          </section>

          <div className="product-seller">
            <ImageWithFallback
              className="meta-avatar meta-avatar-large"
              src={DEFAULT_AVATAR_IMAGE}
              fallback={DEFAULT_AVATAR_IMAGE}
              alt=""
              width="40"
              height="40"
            />
            <div className="product-seller-info">
              <span className="product-seller-label">판매자</span>
              <span className="product-seller-name">{product.ownerNickname || '판매자'}</span>
            </div>
          </div>

          <div className="product-detail-actions">
            <button
              type="button"
              className={`favorite-button${product.isFavorite ? ' active' : ''}`}
              onClick={handleToggleFavorite}
              disabled={favoritePending}
              aria-pressed={product.isFavorite}
              aria-label={product.isFavorite ? '좋아요 취소' : '좋아요'}
            >
              <HeartIcon filled={product.isFavorite} size={20} />
              <span>{product.favoriteCount}</span>
            </button>
          </div>
        </div>
      </article>

      <section className="comments-section" aria-labelledby="product-comments-heading">
        <h2 id="product-comments-heading" className="comments-title">
          댓글달기
        </h2>

        <form className="comment-form" onSubmit={handleCreateComment}>
          <label className="visually-hidden" htmlFor="product-comment-input">
            댓글 내용
          </label>
          <textarea
            id="product-comment-input"
            className="form-input comment-textarea"
            placeholder="댓글을 입력해주세요."
            value={commentInput}
            onChange={(event) => setCommentInput(event.target.value)}
            rows={3}
            disabled={createComment.isPending}
          />
          <div className="comment-form-footer">
            {commentError ? (
              <p className="form-error error-message" role="alert">
                {commentError}
                {commentNeedsLogin ? (
                  <>
                    {' '}
                    <Link href="/signin" className="inline-link">
                      로그인하기
                    </Link>
                  </>
                ) : null}
              </p>
            ) : (
              <span />
            )}
            <button
              type="submit"
              className="btn btn-primary comment-submit"
              disabled={!canSubmitComment}
            >
              {createComment.isPending ? '등록 중...' : '등록'}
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

        {commentsQuery.isFetchNextPageError ? (
          <p className="state-message error-message" role="alert">
            댓글을 더 불러오지 못했어요. 다시 시도해주세요.
          </p>
        ) : null}

        {commentsQuery.hasNextPage ? (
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
        ) : null}
      </section>

      <div className="detail-footer">
        <button type="button" className="btn btn-primary detail-back-button" onClick={handleBack}>
          <span>목록으로 돌아가기</span>
          <ArrowLeftIcon size={18} />
        </button>
      </div>

      <Modal
        open={deleteModalOpen}
        title="상품 삭제"
        onClose={() => {
          if (!deleteProductMutation.isPending) setDeleteModalOpen(false);
        }}
        footer={
          <>
            <button
              type="button"
              className="btn btn-secondary modal-cancel"
              onClick={() => setDeleteModalOpen(false)}
              disabled={deleteProductMutation.isPending}
            >
              취소
            </button>
            <button
              type="button"
              className="btn btn-danger modal-confirm"
              onClick={handleConfirmDelete}
              disabled={deleteProductMutation.isPending}
            >
              {deleteProductMutation.isPending ? '삭제 중...' : '삭제하기'}
            </button>
          </>
        }
      >
        <p className="modal-message">
          정말로 상품을 삭제하시겠습니까?
          <br />
          삭제한 상품은 되돌릴 수 없어요.
        </p>
      </Modal>
    </main>
  );
}
