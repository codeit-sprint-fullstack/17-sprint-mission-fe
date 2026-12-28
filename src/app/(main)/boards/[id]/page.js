import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getArticle } from '@/lib/articles'
import { getComments } from '@/lib/comments'
import ArticleDetail from '@/components/boards/ArticleDetail'
import CommentForm from '@/components/boards/CommentForm'
import CommentList from '@/components/boards/CommentList'
import back from '@/assets/boards/back.svg'
import '@/components/boards/article-detail.css'

export default async function BoardDetailPage({ params }) {
  const { id } = await params
  const article = await getArticle(id)

  if (!article) notFound()

  // 댓글을 못 불러와도 게시글은 보여줌
  const comments = await getComments(id).then(
    (data) => data.list,
    () => null,
  )

  return (
    <div className="article-detail-page">
      <ArticleDetail article={article} />
      <CommentForm articleId={article.id} />
      {comments ? (
        <CommentList comments={comments} />
      ) : (
        <p className="comment-load-error">
          댓글을 불러오지 못했어요. 새로고침해 주세요.
        </p>
      )}
      <Link href="/boards" className="back-button">
        목록으로 돌아가기
        <Image src={back} alt="" width={20} height={17} />
      </Link>
    </div>
  )
}
