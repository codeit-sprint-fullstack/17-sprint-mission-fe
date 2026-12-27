import Link from 'next/link';
import { notFound } from 'next/navigation';
import ArticleMenu from '@/components/ArticleMenu';
import CommentForm from '@/components/CommentForm';
import CommentList from '@/components/CommentList';
import { getArticle, getArticleComments } from '@/lib/api';
import { formatDate, getFakeMeta } from '@/lib/articleMeta';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const article = await getArticle(id);
  return { title: article ? `${article.title} | 판다마켓` : '게시글 없음 | 판다마켓' };
}

export default async function ArticleDetailPage({ params }) {
  // 폴더 이름 [id] 자리에 들어온 값. 예: /articles/abc → id는 'abc'
  const { id } = await params;
  const article = await getArticle(id);

  // 없는 글이면 404 페이지를 보여준다.
  if (!article) notFound();

  // 게시글이 있는 걸 확인한 다음에 댓글을 불러온다.
  const { list: comments } = await getArticleComments(article.id, { limit: 50 });

  const { nickname, likeCount } = getFakeMeta(article.id);

  return (
    <div className="mx-auto max-w-300 px-4 pt-4 pb-16 md:px-6 md:pt-8">
      <article>
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-base font-bold text-gray-800 md:text-xl">{article.title}</h2>
          <ArticleMenu articleId={article.id} />
        </div>
        <div className="mt-4 flex items-center gap-4 border-b border-gray-200 pb-4 text-sm">
          <span className="text-gray-600">{nickname}</span>
          <span className="text-gray-400">{formatDate(article.createdAt)}</span>
          <span className="flex items-center gap-1 border-l border-gray-200 pl-4 text-gray-500 tabular-nums">
            <span aria-hidden="true">♡</span>
            {likeCount.toLocaleString()}
          </span>
        </div>
        {/* whitespace-pre-wrap: 입력할 때 넣은 줄바꿈을 그대로 보여준다 */}
        <p className="mt-4 text-base whitespace-pre-wrap text-gray-800 md:mt-6 md:text-lg">{article.content}</p>
      </article>

      <section className="mt-8 flex flex-col gap-6">
        <CommentForm articleId={article.id} />
        <CommentList articleId={article.id} comments={comments} />
      </section>

      <div className="mt-10 flex justify-center md:mt-16">
        <Link
          href="/articles"
          className="rounded-full bg-[#3692ff] px-10 py-3 font-semibold text-white hover:bg-[#1967d6]"
        >
          목록으로 돌아가기
        </Link>
      </div>
    </div>
  );
}
