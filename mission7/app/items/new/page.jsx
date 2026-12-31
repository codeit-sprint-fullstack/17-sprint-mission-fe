'use client';

import Link from 'next/link';
import { useActionState, useState } from 'react';
import { registerProduct } from './actions';

export default function NewProduct() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [tags, setTags] = useState('');
  const [error, action, pending] = useActionState(registerProduct, null);
  const validPrice = /^\d+$/.test(price) && Number.isSafeInteger(Number(price)) && Number(price) > 0;

  return <main className="shell">
    <form className="article-form" action={action}>
      <div className="heading">
        <h1>상품 등록하기</h1>
        <button className="button" disabled={pending || !name.trim() || !description.trim() || !validPrice}>
          {pending ? '등록 중…' : '등록'}
        </button>
      </div>
      <label>상품명
        <input name="name" placeholder="상품명을 입력해주세요" maxLength={100} required
          value={name} onChange={event => setName(event.target.value)} />
      </label>
      <label>상품 소개
        <textarea name="description" placeholder="상품 소개를 입력해주세요" maxLength={1000} required
          value={description} onChange={event => setDescription(event.target.value)} />
      </label>
      <label>판매 가격 (원)
        <input name="price" inputMode="numeric" placeholder="판매 가격을 입력해주세요" required
          value={price} onChange={event => setPrice(event.target.value)} />
      </label>
      <label>태그 (선택)
        <input name="tags" placeholder="쉼표로 태그를 구분해주세요" maxLength={300}
          value={tags} onChange={event => setTags(event.target.value)} />
      </label>
      {error && <p role="alert">{error}</p>}
      <div className="back"><Link href="/items">중고마켓으로 돌아가기</Link></div>
    </form>
  </main>;
}