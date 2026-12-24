import { notFound } from 'next/navigation';
import { getArticle } from '@/lib/api';
import ArticleFormPage from '@/views/ArticleFormPage/ArticleFormPage';
import { updateArticleAction } from '../../actions';

export const metadata = { title: '게시글 수정 | 판다마켓' };

// 수정 페이지는 등록 페이지와 같은 화면을 쓰고, 기존 내용을 채워서 보여 줍니다.
export default async function EditArticlePage({ params }) {
  const { id } = await params;
  const article = await getArticle(id);
  if (!article) notFound();

  return (
    <ArticleFormPage
      heading="게시글 수정하기"
      action={updateArticleAction.bind(null, id)}
      defaultValues={{ title: article.title, content: article.content }}
    />
  );
}
