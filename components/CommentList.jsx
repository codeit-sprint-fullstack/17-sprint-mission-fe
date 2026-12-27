import CommentItem from '@/components/CommentItem';

export default function CommentList({ articleId, comments }) {
  if (comments.length === 0) {
    return (
      <p className="py-12 text-center text-base whitespace-pre-line text-gray-400">
        {'아직 댓글이 없어요,\n지금 댓글을 달아보세요!'}
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-6">
      {comments.map((comment) => (
        <li key={comment.id}>
          <CommentItem articleId={articleId} comment={comment} />
        </li>
      ))}
    </ul>
  );
}
