import Image from 'next/image';
import { DEFAULT_ARTICLE_IMAGE, formatDate, getFakeMeta } from '@/lib/articleMeta';

export default function ArticleItem({ article }) {
  const { nickname, likeCount } = getFakeMeta(article.id);

  return (
    <article className="border-b border-gray-200 pb-6">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-lg font-semibold text-gray-800 md:text-xl">{article.title}</h3>
        <div className="flex size-18 shrink-0 items-center justify-center rounded-lg border border-gray-100 bg-white">
          <Image src={DEFAULT_ARTICLE_IMAGE} alt="" width={48} height={48} />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2 text-sm">
        <span className="text-gray-600">{nickname}</span>
        <span className="text-gray-400">{formatDate(article.createdAt)}</span>
        {/* 너비를 고정하고 왼쪽 정렬해서, 숫자 길이와 상관없이 하트가 한 줄로 선다 */}
        <span className="ml-auto flex w-16 items-center gap-1 text-gray-500 tabular-nums">
          <span aria-hidden="true">♡</span>
          {likeCount.toLocaleString()}
        </span>
      </div>
    </article>
  );
}
