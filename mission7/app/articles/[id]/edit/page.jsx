import { notFound } from 'next/navigation';
import { getArticle } from '@/lib/api';
import { ArticleForm } from '../../article-form';

export default async function EditArticle({ params }) {
  const { id } = await params;
  if (!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id)) notFound();
  const article = await getArticle(id);
  if (!article) notFound();
  return <main className="shell"><ArticleForm article={article} /></main>;
}
