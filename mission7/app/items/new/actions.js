'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createProduct } from '@/lib/api';

export async function registerProduct(_previous, form) {
  const name = String(form.get('name') ?? '').trim();
  const description = String(form.get('description') ?? '').trim();
  const priceText = String(form.get('price') ?? '').trim();
  const price = Number(priceText);
  const tags = String(form.get('tags') ?? '').split(',').map(tag => tag.trim()).filter(Boolean);

  if (!name || name.length > 100 || !description || description.length > 1000) {
    return '상품명은 100자 이내, 상품 소개는 1,000자 이내로 입력해 주세요.';
  }
  if (!/^\d+$/.test(priceText) || !Number.isSafeInteger(price) || price < 1) {
    return '판매 가격은 1원 이상의 정수로 입력해 주세요.';
  }
  if (tags.some(tag => tag.length > 30)) return '태그는 하나당 30자 이내로 입력해 주세요.';

  try {
    await createProduct({ name, description, price, tags });
  } catch {
    return '상품을 등록하지 못했습니다. 입력과 API 서버 상태를 확인해 주세요.';
  }
  revalidatePath('/items');
  redirect('/items');
}