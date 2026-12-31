'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import ProductForm from '@/components/ProductForm';
import { useCreateProduct } from '@/hooks/useProducts';
import { clearAuth, getAccessToken } from '@/lib/auth';
import { useIsLoggedIn } from '@/lib/useAuth';

export default function NewProductPage() {
  const router = useRouter();
  const loggedIn = useIsLoggedIn();
  const [error, setError] = useState('');
  const createProductMutation = useCreateProduct();

  const handleSubmit = async (payload) => {
    if (!getAccessToken()) {
      router.push('/signin');
      return;
    }
    setError('');
    try {
      const created = await createProductMutation.mutateAsync(payload);
      const newId = created?.id;
      router.push(newId ? `/items/${newId}` : '/items');
    } catch (submitError) {
      if (submitError?.status === 401) {
        clearAuth();
        router.push('/signin');
        return;
      }
      setError(submitError?.message || '상품 등록에 실패했어요. 다시 시도해주세요.');
    }
  };

  const notice = !loggedIn ? (
    <div className="notice-banner" role="status">
      <p>상품을 등록하려면 로그인이 필요해요.</p>
      <Link href="/signin" className="btn btn-primary btn-small">
        로그인하기
      </Link>
    </div>
  ) : null;

  return (
    <main className="form-page">
      <ProductForm
        mode="create"
        heading="상품 등록하기"
        notice={notice}
        onSubmit={handleSubmit}
        submitting={createProductMutation.isPending}
        error={error}
      />
    </main>
  );
}
