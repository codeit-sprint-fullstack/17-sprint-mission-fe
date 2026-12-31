'use client';

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import ProductForm from '@/components/ProductForm';
import { useProduct, useUpdateProduct } from '@/hooks/useProducts';
import { useMe } from '@/hooks/useUser';
import { getErrorMessage } from '@/lib/api';
import { clearAuth, getAccessToken } from '@/lib/auth';
import { getItemId, normalizeProduct } from '@/lib/format';
import { useAuthUser, useIsLoggedIn } from '@/lib/useAuth';

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const itemId = params?.itemId;

  const loggedIn = useIsLoggedIn();
  const storedUser = useAuthUser();
  const { data: me } = useMe();
  const currentUser = me || storedUser;

  const productQuery = useProduct(itemId, { enabled: loggedIn });
  const updateProductMutation = useUpdateProduct(itemId);
  const [submitError, setSubmitError] = useState('');

  const product = normalizeProduct(productQuery.data);
  const currentUserId = currentUser ? getItemId(currentUser) : undefined;
  const isOwner = Boolean(product) && currentUserId !== undefined && product.ownerId === currentUserId;

  const handleSubmit = async (payload) => {
    if (!getAccessToken()) {
      router.push('/signin');
      return;
    }
    setSubmitError('');
    try {
      await updateProductMutation.mutateAsync(payload);
      router.push(`/items/${itemId}`);
    } catch (error) {
      if (error?.status === 401) {
        clearAuth();
        router.push('/signin');
        return;
      }
      setSubmitError(error?.message || '상품 수정에 실패했어요. 다시 시도해주세요.');
    }
  };

  const notice = !loggedIn ? (
    <div className="notice-banner" role="status">
      <p>상품을 수정하려면 로그인이 필요해요.</p>
      <Link href="/signin" className="btn btn-primary btn-small">
        로그인하기
      </Link>
    </div>
  ) : null;

  let content;
  if (!loggedIn || productQuery.isPending) {
    content = (
      <>
        <div className="form-page-header">
          <h1 className="form-page-title">상품 수정</h1>
        </div>
        {notice}
        <p className="state-message">상품을 불러오는 중이에요...</p>
      </>
    );
  } else if (productQuery.isError || !product) {
    content = (
      <>
        <div className="form-page-header">
          <h1 className="form-page-title">상품 수정</h1>
        </div>
        <div className="state-block">
          <p className="state-message error-message" role="alert">
            {productQuery.error?.status === 404
              ? '상품을 찾을 수 없어요.'
              : getErrorMessage(productQuery.error, '상품을 불러오지 못했어요.')}
          </p>
          <Link href="/items" className="btn btn-secondary">
            목록으로 돌아가기
          </Link>
        </div>
      </>
    );
  } else if (!isOwner) {
    content = (
      <>
        <div className="form-page-header">
          <h1 className="form-page-title">상품 수정</h1>
        </div>
        <div className="state-block">
          <p className="state-message error-message" role="alert">
            본인이 등록한 상품만 수정할 수 있어요.
          </p>
          <Link href={`/items/${itemId}`} className="btn btn-secondary">
            상품 상세로 돌아가기
          </Link>
        </div>
      </>
    );
  } else {
    content = (
      <ProductForm
        key={product.id}
        mode="edit"
        heading="상품 수정"
        initialValues={{
          name: product.name,
          description: product.description,
          price: product.price,
          tags: product.tags,
          images: product.images,
        }}
        onSubmit={handleSubmit}
        submitting={updateProductMutation.isPending}
        error={submitError}
      />
    );
  }

  return <main className="form-page">{content}</main>;
}
