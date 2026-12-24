import { formatRelativeTime, getFakeMeta } from '@/lib/articleMeta';

export default function CommentItem({ comment }) {
  // 댓글에도 작성자 정보가 없어서 게시글과 같은 방법으로 임의 닉네임을 만든다.
  const { nickname } = getFakeMeta(comment.id);

  return (
    <article className="border-b border-gray-200 pb-3">
      <p className="text-sm whitespace-pre-wrap text-gray-800">{comment.content}</p>
      <div className="mt-6 flex items-center gap-2">
        <span
          aria-hidden="true"
          className="flex size-8 items-center justify-center rounded-full bg-gray-200 text-sm text-gray-500"
        >
          {nickname[0]}
        </span>
        <div className="flex flex-col gap-1">
          <span className="text-xs text-gray-600">{nickname}</span>
          <span className="text-xs text-gray-400">{formatRelativeTime(comment.createdAt)}</span>
        </div>
      </div>
    </article>
  );
}
