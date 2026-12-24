'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { removeComment, removePost } from '@/lib/actions';
import Dropdown from './Dropdown';
import Submit from './Submit';

export default function ItemMenu({ postId, commentId, onEdit }) {
  const dialog = useRef(null);
  const [error, setError] = useState('');
  const label = commentId ? '댓글' : '게시글';

  async function remove() {
    const message = commentId
      ? await removeComment(postId, commentId)
      : await removePost(postId);
    if (message) setError(message);
    else dialog.current?.close();
  }

  return (
    <>
      <Dropdown label={label + ' 메뉴'} trigger={<span className="more" />}>
        {commentId
          ? <button onClick={onEdit}>수정하기</button>
          : <Link href={'/community/' + postId + '/edit'}>수정하기</Link>}
        <button onClick={() => { setError(''); dialog.current.showModal(); }}>삭제하기</button>
      </Dropdown>
      <dialog ref={dialog} aria-label={label + ' 삭제'}>
        <p>{label}을 삭제하시겠어요?</p>
        {error && <p className="error" role="alert">{error}</p>}
        <form action={remove}>
          <button className="button secondary" type="button" onClick={() => dialog.current.close()}>취소</button>
          <Submit>삭제</Submit>
        </form>
      </dialog>
    </>
  );
}
