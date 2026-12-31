'use client';

import Link from 'next/link';
import { useQueryClient } from '@tanstack/react-query';
import { DEFAULT_PRODUCT_IMAGE, formatPrice, getProductImage, normalizeProduct } from '@/lib/format';
import { getProduct } from '@/lib/products';
import { queryKeys } from '@/lib/queryKeys';
import { STALE_TIME } from '@/lib/queryClient';
import ImageWithFallback from './ImageWithFallback';
import { HeartIcon } from './Icons';

export default function ProductCard({ product: rawProduct, variant = 'default' }) {
  const queryClient = useQueryClient();
  const product = normalizeProduct(rawProduct);
  if (!product || product.id === undefined) return null;
  const { id } = product;

  // 마우스 호버/포커스 시 상품 상세 데이터를 미리 받아 둔다(Prefetching).
  const prefetchDetail = () => {
    queryClient.prefetchQuery({
      queryKey: queryKeys.products.detail(id),
      queryFn: () => getProduct(id),
      staleTime: STALE_TIME.short,
    });
  };

  return (
    <Link
      href={`/items/${id}`}
      className={`product-card${variant === 'best' ? ' product-card-best' : ''}`}
      onMouseEnter={prefetchDetail}
      onFocus={prefetchDetail}
    >
      <div className="product-card-image">
        {variant === 'best' ? <span className="product-best-badge">Best</span> : null}
        <ImageWithFallback
          src={getProductImage(product)}
          fallback={DEFAULT_PRODUCT_IMAGE}
          alt={product.name}
          width="282"
          height="282"
        />
      </div>
      <div className="product-card-info">
        <h3 className="product-card-name">{product.name}</h3>
        <p className="product-card-price">{formatPrice(product.price)}원</p>
        <p className="product-card-favorite" aria-label={`좋아요 ${product.favoriteCount}개`}>
          <HeartIcon size={14} />
          <span>{product.favoriteCount}</span>
        </p>
      </div>
    </Link>
  );
}
