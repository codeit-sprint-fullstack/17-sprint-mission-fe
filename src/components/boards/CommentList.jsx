import Image from 'next/image'
import { formatTimeAgo } from '@/lib/formatDate'
import replyEmpty from '@/assets/boards/reply-empty.png'
import CommentItem from './CommentItem'

function CommentList({ comments }) {
  if (comments.length === 0) {
    return (
      <div className="comment-empty">
        <Image src={replyEmpty} alt="" width={140} height={140} />
        <p>
          아직 댓글이 없어요,
          <br />
          지금 댓글을 달아보세요!
        </p>
      </div>
    )
  }

  return (
    <ul className="comment-list">
      {comments.map((comment) => (
        <CommentItem
          key={comment.id}
          comment={comment}
          time={formatTimeAgo(comment.createdAt)}
        />
      ))}
    </ul>
  )
}

export default CommentList
