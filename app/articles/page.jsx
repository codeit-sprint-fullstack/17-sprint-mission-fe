import Link from 'next/link';
import ArticleItem from '@/components/ArticleItem';
import ArticleSearch from '@/components/ArticleSearch';
import ArticleSortDropdown from '@/components/ArticleSortDropdown';
import BestArticleCard from '@/components/BestArticleCard';
import { getArticles } from '@/lib/api';
import { toSortValue } from '@/lib/articleMeta';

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
    <div className="mx-auto max-w-300 px-6 py-6">
      <section>
        <h2 className="text-xl font-bold text-gray-900">베스트 게시글</h2>
        <ul className="mt-6 grid grid-cols-3 gap-6">
          {best.list.map((article) => (
            <li key={article.id}>
              <Link href={`/articles/${article.id}`} className="block">
                <BestArticleCard article={article} />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">게시글</h2>
          <Link
            href="/articles/new"
            className="rounded-lg bg-[#3692ff] px-6 py-2 font-semibold text-white hover:bg-[#1967d6]"
          >
            글쓰기
          </Link>
        </div>
        <div className="mt-6 flex gap-4">
          <ArticleSearch keyword={keyword} orderBy={orderBy} />
          <ArticleSortDropdown orderBy={orderBy} keyword={keyword} />
        </div>
        {list.length === 0 ? (
          <p className="py-20 text-center text-gray-400">
            {keyword ? `'${keyword}'에 대한 검색 결과가 없습니다.` : '게시글이 없습니다.'}
          </p>
        ) : (
          <ul className="mt-6 flex flex-col gap-6">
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
