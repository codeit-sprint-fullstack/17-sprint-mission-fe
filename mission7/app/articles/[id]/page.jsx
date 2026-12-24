import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getArticle, getArticleComments } from '@/lib/api';
import { CommentForm } from '../article-form';
import ArticleMeta from '../article-meta';
import CommentItem from '../comment-item';
import { removeArticle } from '../actions';

export default async function Detail({ params }) {
  const { id } = await params;
  if (!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id)) notFound();
  const article = await getArticle(id);
  if (!article) notFound();
  const comments = await getArticleComments(id);

  return <main className="shell">
    <div className="detail-header">
      <div className="heading"><h1>{article.title}</h1>
        <details className="menu"><summary aria-label="게시글 메뉴">⋮</summary>
          <div><Link href={'/articles/' + id + '/edit'}>수정하기</Link>
            <form action={removeArticle.bind(null, id)}><button>삭제하기</button></form></div>
        </details>
      </div>
      <ArticleMeta article={article} />
    </div>
    <p className="content">{article.content}</p>
    <CommentForm id={id} />
    {comments.length ? <ul className="comments">{comments.map(comment => <CommentItem key={comment.id} articleId={id} comment={comment} />)}</ul> : <p className="empty">아직 댓글이 없어요.</p>}
    <div className="back"><Link className="button" href="/articles">목록으로 돌아가기 ↩</Link></div>
  </main>;
}
