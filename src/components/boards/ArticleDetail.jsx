'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { deleteArticle } from '@/lib/articles'
import { formatDate } from '@/lib/formatDate'
import profile from '@/assets/boards/profile.svg'
import heartLarge from '@/assets/boards/heart-large.svg'
import KebabMenu from './KebabMenu'

function ArticleDetail({ article }) {
  const router = useRouter()

  const handleDelete = async () => {
    try {
      await deleteArticle(article.id)
      router.push('/boards')
    } catch (err) {
      alert(err.message)
    }
  }

  return (
    <article className="article-detail">
      <div className="article-detail-head">
        <div className="article-detail-title-row">
          <h1>{article.title}</h1>
          <KebabMenu
            onEdit={() => router.push(`/boards/${article.id}/edit`)}
            onDelete={handleDelete}
          />
        </div>
        <div className="article-detail-meta">
          <div className="article-detail-author">
            <Image src={profile} alt="" width={40} height={40} />
            <span className="article-detail-nickname">총명한판다</span>
            <span className="article-detail-date">
              {formatDate(article.createdAt)}
            </span>
          </div>
          <span className="article-detail-divider" />
          <div className="article-detail-like">
            <Image src={heartLarge} alt="" width={32} height={32} />
            <span>123</span>
          </div>
        </div>
      </div>
      <p className="article-detail-content">{article.content}</p>
    </article>
  )
}

export default ArticleDetail
