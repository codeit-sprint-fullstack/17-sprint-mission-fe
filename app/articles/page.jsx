import Link from 'next/link';
import ArticleItem from '@/components/ArticleItem';
import ArticleSearch from '@/components/ArticleSearch';
import ArticleSortDropdown from '@/components/ArticleSortDropdown';
import BestArticleCard from '@/components/BestArticleCard';
import { getArticles } from '@/lib/api';
import { toSortValue } from '@/lib/articleMeta';

// index 0: 항상 보임, 1: 태블릿부터, 2: PC부터
const BEST_VISIBILITY = [undefined, 'hidden md:block', 'hidden xl:block'];

export const metadata = {
  title: '자유게시판 | 판다마켓',
};

export default async function ArticlesPage({ searchParams }) {
  // Next.js 16에서 searchParams는 Promise라서 await로 꺼낸다.
  const params = await searchParams;
  const keyword = params.keyword ?? '';
  const orderBy = toSortValue(params.orderBy);

  // 두 요청은 서로 기다릴 필요가 없어서 동시에 보낸다.
  const [best, { list }] = await Promise.all([
    getArticles({ offset: 0, limit: 3, orderBy: 'recent' }),
    getArticles({ offset: 0, limit: 10, orderBy, keyword }),
  ]);

  return (
    <div className="mx-auto max-w-300 px-4 pt-4 pb-16 md:px-6 md:pt-6">
      <section>
        <h2 className="text-lg font-bold text-gray-900 md:text-xl">베스트 게시글</h2>
        {/* 모바일 1개, 태블릿 2개, PC 3개. 3개를 받아 두고 작은 화면에서는 뒤의 카드를 숨긴다. */}
        <ul className="mt-4 grid grid-cols-1 gap-4 md:mt-6 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
          {best.list.map((article, index) => (
            <li key={article.id} className={BEST_VISIBILITY[index]}>
              <Link href={`/articles/${article.id}`} className="block">
                <BestArticleCard article={article} />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900 md:text-xl">게시글</h2>
          <Link
            href="/articles/new"
            className="rounded-lg bg-[#3692ff] px-6 py-2 font-semibold text-white hover:bg-[#1967d6]"
          >
            글쓰기
          </Link>
        </div>
        <div className="mt-4 flex gap-2 md:mt-6 md:gap-4">
          <ArticleSearch keyword={keyword} orderBy={orderBy} />
          <ArticleSortDropdown orderBy={orderBy} keyword={keyword} />
        </div>
        {list.length === 0 ? (
          <p className="py-20 text-center text-gray-400">
            {keyword ? `'${keyword}'에 대한 검색 결과가 없습니다.` : '게시글이 없습니다.'}
          </p>
        ) : (
          <ul className="mt-4 flex flex-col gap-6 md:mt-6">
            {list.map((article) => (
              <li key={article.id}>
                <Link href={`/articles/${article.id}`} className="block">
                  <ArticleItem article={article} />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
