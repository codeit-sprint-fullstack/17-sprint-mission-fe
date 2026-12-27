'use client';

import { useState, useTransition } from 'react';
import { createComment } from '@/app/articles/actions';

export default function CommentForm({ articleId }) {
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [isPending, startTransition] = useTransition();

  // 공백만 입력한 경우는 입력하지 않은 것으로 본다.
  const isValid = content.trim() !== '';

  function handleSubmit(event) {
    event.preventDefault();
    if (!isValid || isPending) return;

    setError('');
    startTransition(async () => {
      const result = await createComment(articleId, content);
      if (result?.error) {
        setError(result.error);
        return;
      }
      setContent(''); // 등록에 성공하면 입력창을 비운다.
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <label htmlFor="comment" className="text-base font-semibold text-gray-900">
        댓글달기
      </label>
      <textarea
        id="comment"
        value={content}
        onChange={(event) => setContent(event.target.value)}
        placeholder="댓글을 입력해주세요."
        className="h-26 resize-none rounded-xl bg-gray-100 px-4 py-3 text-base md:px-6 md:py-4 text-gray-800 placeholder:text-gray-400 focus:outline-2 focus:outline-[#3692ff]"
      />
      {error && (
        <p role="alert" className="text-sm text-red-500">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={!isValid || isPending}
        className="self-end rounded-lg bg-[#3692ff] px-6 py-2 font-semibold text-white hover:bg-[#1967d6] disabled:cursor-not-allowed disabled:bg-gray-400"
      >
        {isPending ? '등록 중...' : '등록'}
      </button>
    </form>
  );
}
