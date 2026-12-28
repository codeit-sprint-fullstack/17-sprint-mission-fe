'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { createArticle, updateArticle } from '@/lib/articles'
import './article-form.css'

function ArticleForm({ article }) {
  const router = useRouter()
  const [title, setTitle] = useState(article?.title ?? '')
  const [content, setContent] = useState(article?.content ?? '')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const isFilled = title.trim() !== '' && content.trim() !== ''

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      const values = { title, content }
      const saved = article
        ? await updateArticle(article.id, values)
        : await createArticle(values)
      router.push(`/boards/${saved.id}`)
    } catch (err) {
      setError(err.message)
      setIsSubmitting(false)
    }
  }

  return (
    <form className="article-form" onSubmit={handleSubmit}>
      <div className="article-form-head">
        <h1>게시글 쓰기</h1>
        <button type="submit" disabled={!isFilled || isSubmitting}>
          등록
        </button>
      </div>

      <div className="article-form-field">
        <label htmlFor="title">*제목</label>
        <input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="제목을 입력해주세요"
        />
      </div>

      <div className="article-form-field">
        <label htmlFor="content">*내용</label>
        <textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="내용을 입력해주세요"
        />
      </div>

      {error && <p className="article-form-error">{error}</p>}
    </form>
  )
}

export default ArticleForm
