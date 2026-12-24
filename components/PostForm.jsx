'use client';

import { useState } from 'react';
import { savePost } from '@/lib/actions';
import Submit from './Submit';

export default function PostForm({ post }) {
  const [title, setTitle] = useState(post?.title ?? '');
  const [content, setContent] = useState(post?.content ?? '');
  const [error, setError] = useState('');

  async function submit(form) {
    const message = await savePost(post?.id ?? null, form);
    setError(message);
  }

  return (
    <form className="post-form" action={submit}>
      <div className="heading">
        <h1>{post ? '게시글 수정하기' : (
          <><span className="wide-title">게시글 쓰기</span><span className="compact-title">상품 등록하기</span></>
        )}</h1>
        <Submit disabled={!title.trim() || !content.trim()}>{post ? '수정' : '등록'}</Submit>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      <label>
        *제목
        <input name="title" placeholder="제목을 입력해주세요" required value={title}
          onChange={event => setTitle(event.target.value)} />
      </label>
      <label>
        *내용
        <textarea name="content" placeholder="내용을 입력해주세요" required value={content}
          onChange={event => setContent(event.target.value)} />
      </label>
    </form>
  );
}
