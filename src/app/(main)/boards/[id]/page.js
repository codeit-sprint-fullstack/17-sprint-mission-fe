import ArticleDetailPage from '@/views/ArticleDetailPage/ArticleDetailPage';

export default async function ArticlePage({ params }) {
  const { id } = await params;
  return <ArticleDetailPage id={id} />;
}
