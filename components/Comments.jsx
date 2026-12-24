'use client';

import { useState } from 'react';
import { saveComment } from '@/lib/actions';
import ItemMenu from './ItemMenu';
import Submit from './Submit';

export function CommentForm({ postId, item, onClose }) {
  const [value, setValue] = useState(item?.content ?? '');
  const [error, setError] = useState('');

  async function submit(form) {
    const message = await saveComment(postId, item?.id ?? null, form);
    setError(message);
    if (!message) {
      setValue('');
      onClose?.();
    }
  }

  return (
    <form className="comment-form" action={submit}>
      <textarea name="content" aria-label={item ? '댓글 수정' : '댓글 입력'}
        placeholder="댓글을 입력해주세요." value={value} required
        onChange={event => setValue(event.target.value)} />
      {error && <p className="error" role="alert">{error}</p>}
      <div>
        {item && <button className="button secondary" type="button" onClick={onClose}>취소</button>}
        <Submit disabled={!value.trim()}>{item ? '수정' : '등록'}</Submit>
      </div>
    </form>
  );
}

export function Comment({ postId, item, children }) {
  const [editing, setEditing] = useState(false);
  return (
    <article className="comment">
      {editing ? (
        <CommentForm postId={postId} item={item} onClose={() => setEditing(false)} />
      ) : (
        <div className="row-top">
          <p>{item.content}</p>
          <ItemMenu postId={postId} commentId={item.id} onEdit={() => setEditing(true)} />
        </div>
      )}
      {children}
    </article>
  );
}
