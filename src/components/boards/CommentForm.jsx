'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { createComment } from '@/lib/comments'

function CommentForm({ articleId }) {
  const router = useRouter()
  const [content, setContent] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      await createComment(articleId, content)
      setContent('')
      router.refresh()
    } catch (err) {
      setError(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      <div className="comment-field">
        <label htmlFor="comment">댓글달기</label>
        <textarea
          id="comment"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          readOnly={isSubmitting}
          placeholder="댓글을 입력해주세요."
        />
        {error && <p className="comment-error">{error}</p>}
      </div>
      <button type="submit" disabled={content.trim() === '' || isSubmitting}>
        등록
      </button>
    </form>
  )
}

export default CommentForm
