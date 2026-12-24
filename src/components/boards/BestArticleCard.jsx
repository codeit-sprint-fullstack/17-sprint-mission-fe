import Image from 'next/image'
import Link from 'next/link'
import { formatDate } from '@/lib/formatDate'
import defaultImage from '@/assets/boards/default-image.png'
import medal from '@/assets/boards/medal.svg'
import heartSmall from '@/assets/boards/heart-small.svg'

function BestArticleCard({ article }) {
  return (
    <li className="best-card-wrap">
      <Link href={`/boards/${article.id}`} className="best-card">
        <div className="best-badge">
          <Image src={medal} alt="" width={16} height={16} />
          <span>Best</span>
        </div>
        <div className="best-card-body">
          <h3 className="best-card-title">{article.title}</h3>
          <div className="article-thumb">
            <Image src={defaultImage} alt="" />
          </div>
        </div>
        <div className="best-card-info">
          <div className="best-card-meta">
            <span className="best-card-nickname">총명한판다</span>
            <span className="best-card-like">
              <Image src={heartSmall} alt="" width={16} height={16} />
              9999+
            </span>
          </div>
          <span className="best-card-date">
            {formatDate(article.createdAt)}
          </span>
        </div>
      </Link>
    </li>
  )
}

export default BestArticleCard
