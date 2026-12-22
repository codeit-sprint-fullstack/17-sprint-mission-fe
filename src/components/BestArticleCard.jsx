import Link from 'next/link';
import { DEFAULT_ARTICLE_IMAGE, normalizeArticle } from '@/lib/format';
import ImageWithFallback from './ImageWithFallback';
import { MedalIcon } from './Icons';
import { ArticleMeta } from './ArticleCard';

export default function BestArticleCard({ article }) {
  const normalized = normalizeArticle(article) || {};
  const id = normalized.id;

  return (
    <article className="best-card">
      <Link href={`/boards/${id}`} className="best-card-link">
        <div className="best-card-top">
          <span className="best-badge">
            <MedalIcon size={14} />
            베스트 게시글
          </span>
          <h3 className="best-card-title">{normalized.title}</h3>
        </div>
        <div className="best-card-image">
          <ImageWithFallback
            src={normalized.image}
            fallback={DEFAULT_ARTICLE_IMAGE}
            alt=""
            width="400"
            height="225"
          />
        </div>
        <ArticleMeta
          writer={normalized.writer}
          likeCount={normalized.likeCount}
          createdAt={normalized.createdAt}
        />
      </Link>
    </article>
  );
}
