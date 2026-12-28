'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { deleteComment, updateComment } from '@/lib/comments'
import profile from '@/assets/boards/profile.svg'
import KebabMenu from './KebabMenu'

function CommentItem({ comment, time }) {
  const router = useRouter()
  const [isEditing, setIsEditing] = useState(false)
  const [content, setContent] = useState(comment.content)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleUpdate = async () => {
    setIsSubmitting(true)

    try {
      await updateComment(comment.id, content)
      setIsEditing(false)
      router.refresh()
    } catch (err) {
      alert(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async () => {
    try {
      await deleteComment(comment.id)
      router.refresh()
    } catch (err) {
      alert(err.message)
    }
  }

  const handleCancel = () => {
    setContent(comment.content)
    setIsEditing(false)
  }

  const author = (
    <div className="comment-author">
      <Image src={profile} alt="" width={32} height={32} />
      <div className="comment-author-info">
        <span className="comment-nickname">똑똑한판다</span>
        <span className="comment-time">{time}</span>
      </div>
    </div>
  )

  if (isEditing) {
    return (
      <li className="comment-item comment-item-editing">
        <textarea
          className="comment-edit-input"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <div className="comment-edit-footer">
          {author}
          <div className="comment-edit-buttons">
            <button
              type="button"
              className="comment-cancel"
              onClick={handleCancel}
            >
              취소
            </button>
            <button
              type="button"
              className="comment-save"
              disabled={content.trim() === '' || isSubmitting}
              onClick={handleUpdate}
            >
              수정 완료
            </button>
          </div>
        </div>
      </li>
    )
  }

  return (
    <li className="comment-item">
      <div className="comment-main">
        <p className="comment-content">{comment.content}</p>
        {author}
      </div>
      <KebabMenu onEdit={() => setIsEditing(true)} onDelete={handleDelete} />
    </li>
  )
}

export default CommentItem
