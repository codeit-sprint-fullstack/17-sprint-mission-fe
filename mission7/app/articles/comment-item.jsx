'use client';

import { useActionState, useState } from 'react';
import { removeComment, updateComment } from './actions';

export default function CommentItem({ articleId, comment }) {
  const [mode, setMode] = useState(null);

  return <li>
    <div className="comment-row">
      {mode !== 'edit' && <p>{comment.content}</p>}
      {!mode && <details className="menu">
        <summary aria-label="댓글 메뉴">⋮</summary>
        <div>
          <button type="button" onClick={() => setMode('edit')}>수정하기</button>
          <button type="button" onClick={() => setMode('delete')}>삭제하기</button>
        </div>
      </details>}
    </div>
    {mode && <CommentAction articleId={articleId} comment={comment} mode={mode}
      close={() => setMode(null)} />}
    <small>판다마켓 회원 · {comment.createdAt.slice(0, 10)}</small>
  </li>;
}

function CommentAction({ articleId, comment, mode, close }) {
  const [content, setContent] = useState(comment.content);
  const editing = mode === 'edit';
  const [error, action, pending] = useActionState(async (_previous, data) => {
    const message = editing
      ? await updateComment(articleId, comment.id, data)
      : await removeComment(articleId, comment.id);
    if (!message) close();
    return message;
  }, null);

  return <form className="comment-action" action={action}>
    {editing
      ? <textarea aria-label="댓글 수정 내용" name="content" value={content}
          onChange={event => setContent(event.target.value)} required maxLength={2000} disabled={pending} />
      : <p>이 댓글을 삭제할까요?</p>}
    <div className="comment-action-buttons">
      <button className="comment-cancel" type="button" onClick={close} disabled={pending}>취소</button>
      <button className="button" disabled={pending || (editing && !content.trim())}>
        {editing ? '수정 완료' : '댓글 삭제'}
      </button>
    </div>
    {error && <p role="alert">{error}</p>}
  </form>;
}
