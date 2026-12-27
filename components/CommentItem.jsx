'use client';

import { useState, useTransition } from 'react';
import KebabMenu from '@/components/KebabMenu';
import { removeComment, updateComment } from '@/app/articles/actions';
import { formatRelativeTime, getFakeMeta } from '@/lib/articleMeta';

export default function CommentItem({ articleId, comment }) {
  // 댓글에도 작성자 정보가 없어서 게시글과 같은 방법으로 임의 닉네임을 만든다.
  const { nickname } = getFakeMeta(comment.id);
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(comment.content);
  const [error, setError] = useState('');
  const [isPending, startTransition] = useTransition();

  const isValid = draft.trim() !== '';

  function startEdit() {
    setDraft(comment.content);
    setError('');
    setIsEditing(true);
  }

  function handleUpdate() {
    if (!isValid || isPending) return;
    setError('');
    startTransition(async () => {
      const result = await updateComment(articleId, comment.id, draft);
      if (result?.error) {
        setError(result.error);
        return;
      }
      setIsEditing(false); // 성공하면 보기 모드로 돌아간다.
    });
  }

  function handleDelete() {
    if (!window.confirm('댓글을 삭제할까요?')) return;
    startTransition(async () => {
      const result = await removeComment(articleId, comment.id);
      if (result?.error) window.alert(result.error);
    });
  }

  return (
    <article className="border-b border-gray-200 pb-3">
      {isEditing ? (
        <div className="flex flex-col gap-2">
          <textarea
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            aria-label="댓글 수정"
            autoFocus
            className="h-20 resize-none rounded-xl bg-gray-100 px-4 py-3 text-base md:px-6 md:py-4 text-gray-800 focus:outline-2 focus:outline-[#3692ff]"
          />
          {error && (
            <p role="alert" className="text-sm text-red-500">
              {error}
            </p>
          )}
        </div>
      ) : (
        <div className="flex items-start justify-between gap-4">
          <p className="text-sm whitespace-pre-wrap text-gray-800">{comment.content}</p>
          <KebabMenu
            label="댓글 메뉴"
            disabled={isPending}
            items={[
              { label: '수정하기', onSelect: startEdit },
              { label: '삭제하기', onSelect: handleDelete },
            ]}
          />
        </div>
      )}

      <div className="mt-6 flex items-center gap-2">
        <span
          aria-hidden="true"
          className="flex size-8 items-center justify-center rounded-full bg-gray-200 text-sm text-gray-500"
        >
          {nickname[0]}
        </span>
        <div className="flex flex-col gap-1">
          <span className="text-xs text-gray-600">{nickname}</span>
          {/* 서버와 브라우저의 시각 차이로 "N분 전"이 1분 어긋날 수 있어 경고를 끈다 */}
          <span suppressHydrationWarning className="text-xs text-gray-400">
            {formatRelativeTime(comment.createdAt)}
          </span>
        </div>

        {isEditing && (
          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              disabled={isPending}
              className="px-4 py-2 font-semibold text-gray-500 hover:text-gray-700"
            >
              취소
            </button>
            <button
              type="button"
              onClick={handleUpdate}
              disabled={!isValid || isPending}
              className="rounded-lg bg-[#3692ff] px-6 py-2 font-semibold text-white hover:bg-[#1967d6] disabled:cursor-not-allowed disabled:bg-gray-400"
            >
              {isPending ? '수정 중...' : '수정 완료'}
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
