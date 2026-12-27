import Image from 'next/image';
import { DEFAULT_ARTICLE_IMAGE, formatDate, getFakeMeta } from '@/lib/articleMeta';

export default function BestArticleCard({ article }) {
  const { nickname, likeCount } = getFakeMeta(article.id);

  return (
    <article className="flex h-42 flex-col rounded-lg bg-gray-50 px-6 pb-4">
      <span className="w-fit rounded-b-2xl bg-[#3692ff] px-6 py-0.5 text-base font-semibold text-white">
        🏅 Best
      </span>
      <div className="mt-4 flex items-start justify-between gap-2">
        <h3 className="line-clamp-2 text-lg font-semibold text-gray-800 md:text-xl">{article.title}</h3>
        <div className="flex size-18 shrink-0 items-center justify-center rounded-lg border border-gray-100 bg-white">
          <Image src={DEFAULT_ARTICLE_IMAGE} alt="" width={48} height={48} />
        </div>
      </div>
      <div className="mt-auto flex items-center gap-2 text-sm">
        <span className="text-gray-600">{nickname}</span>
        <span className="flex items-center gap-1 text-gray-500 tabular-nums">
          <span aria-hidden="true">♡</span>
          {likeCount.toLocaleString()}
        </span>
        <span className="ml-auto text-gray-400">{formatDate(article.createdAt)}</span>
      </div>
    </article>
  );
}
