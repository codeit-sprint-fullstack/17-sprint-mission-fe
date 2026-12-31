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
        <span className="best-badge">
          <MedalIcon size={14} />
          <span>Best</span>
        </span>
        <div className="best-card-body">
          <h3 className="best-card-title">{normalized.title}</h3>
          <div className="best-card-thumb">
            <ImageWithFallback
              src={normalized.image}
              fallback={DEFAULT_ARTICLE_IMAGE}
              alt=""
              width="72"
              height="72"
            />
          </div>
        </div>
        <ArticleMeta
          variant="best"
          writer={normalized.writer}
          likeCount={normalized.likeCount}
          createdAt={normalized.createdAt}
        />
      </Link>
    </article>
  );
}
