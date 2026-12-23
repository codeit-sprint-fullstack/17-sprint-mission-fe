import Image from 'next/image'
import Link from 'next/link'
import { formatDate } from '@/lib/formatDate'
import defaultImage from '@/assets/boards/default-image.png'
import profile from '@/assets/boards/profile.svg'
import heart from '@/assets/boards/heart.svg'

function ArticleItem({ article }) {
  return (
    <li className="article-item">
      <Link href={`/boards/${article.id}`}>
        <div className="article-item-row">
          <h3 className="article-item-title">{article.title}</h3>
          <div className="article-thumb">
            <Image src={defaultImage} alt="" />
          </div>
        </div>
        <div className="article-item-info">
          <div className="article-author">
            <Image src={profile} alt="" width={24} height={24} />
            <span className="article-nickname">총명한 판다</span>
            <span className="article-date">
              {formatDate(article.createdAt)}
            </span>
          </div>
          <div className="article-like">
            <Image src={heart} alt="" width={24} height={24} />
            <span>9999+</span>
          </div>
        </div>
      </Link>
    </li>
  )
}

export default ArticleItem
