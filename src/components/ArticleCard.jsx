import Link from 'next/link';
import {
  DEFAULT_ARTICLE_IMAGE,
  DEFAULT_AVATAR_IMAGE,
  formatDate,
  getLikeCount,
  getWriterNickname,
  normalizeArticle,
  resolveAvatarImage,
} from '@/lib/format';
import ImageWithFallback from './ImageWithFallback';
import { HeartIcon } from './Icons';

export function ArticleMeta({ writer, likeCount, createdAt }) {
  return (
    <div className="article-meta">
      <span className="meta-writer">
        <ImageWithFallback
          className="meta-avatar"
          src={resolveAvatarImage(writer && writer.image)}
          fallback={DEFAULT_AVATAR_IMAGE}
          alt=""
          width="24"
          height="24"
        />
        <span className="meta-nickname">{getWriterNickname(writer)}</span>
      </span>
      <span className="meta-date">{formatDate(createdAt)}</span>
      <span className="meta-likes" aria-label={`좋아요 ${getLikeCount(likeCount)}개`}>
        <HeartIcon filled size={14} />
        <span>{getLikeCount(likeCount)}</span>
      </span>
    </div>
  );
}

export default function ArticleCard({ article }) {
  const normalized = normalizeArticle(article) || {};
  const id = normalized.id;

  return (
    <article className="article-card">
      <Link href={`/boards/${id}`} className="article-card-link">
        <div className="article-card-body">
          <h3 className="article-card-title">{normalized.title}</h3>
          <div className="article-card-thumb">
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
          writer={normalized.writer}
          likeCount={normalized.likeCount}
          createdAt={normalized.createdAt}
        />
      </Link>
    </article>
  );
}
