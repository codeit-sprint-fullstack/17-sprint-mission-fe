'use client';

import { useActionState, useState } from 'react';
import { submitArticle, submitComment } from './actions';

export function ArticleForm({ article }) {
  const [title, setTitle] = useState(article?.title ?? '');
  const [content, setContent] = useState(article?.content ?? '');
  const [error, action, pending] = useActionState(submitArticle.bind(null, article?.id ?? null), null);

  return <form className="article-form" action={action}>
    <div className="heading"><h1>{article ? '게시글 수정' : '게시글 쓰기'}</h1>
      <button className="button" disabled={pending || !title.trim() || !content.trim()}>등록</button>
    </div>
    <label>*제목<input name="title" placeholder="제목을 입력해주세요" value={title} onChange={event => setTitle(event.target.value)} maxLength={100} required /></label>
    <label>*내용<textarea name="content" placeholder="내용을 입력해주세요" value={content} onChange={event => setContent(event.target.value)} maxLength={10000} required /></label>
    {error && <p role="alert">{error}</p>}
  </form>;
}

export function CommentForm({ id }) {
  const [content, setContent] = useState('');
  const [error, action, pending] = useActionState(async (previous, data) => {
    const message = await submitComment(id, previous, data);
    if (!message) setContent('');
    return message;
  }, null);
  return <form className="comment-form" action={action}>
    <label>댓글달기<textarea name="content" placeholder="댓글을 입력해주세요." value={content} onChange={event => setContent(event.target.value)} required maxLength={1000} /></label>
    <button className="button" disabled={pending || !content.trim()}>등록</button>
    {error && <p role="alert">{error}</p>}
  </form>;
}
