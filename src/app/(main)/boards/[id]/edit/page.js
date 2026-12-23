import { notFound } from 'next/navigation'
import ArticleForm from '@/components/boards/ArticleForm'
import { getArticle } from '@/lib/articles'

export default async function EditBoardPage({ params }) {
  const { id } = await params
  const article = await getArticle(id)

  if (!article) notFound()

  return <ArticleForm article={article} />
}
