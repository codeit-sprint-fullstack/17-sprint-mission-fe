import { notFound } from 'next/navigation';
import { getArticle } from './api';

export default async function readPost(params) {
  const { id } = await params;
  if (!/^[1-9]\d*$/.test(id) || Number(id) > 2147483647) notFound();
  const post = await getArticle(Number(id));
  if (!post) notFound();
  return post;
}
