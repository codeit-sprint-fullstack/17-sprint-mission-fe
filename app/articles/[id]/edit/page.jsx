import { notFound } from 'next/navigation';
import ArticleForm from '@/components/ArticleForm';
import { getArticle } from '@/lib/api';
import { updateArticle } from '../../actions';

export const metadata = {
  title: '게시글 수정 | 판다마켓',
};

export default async function EditArticlePage({ params }) {
  const { id } = await params;
  const article = await getArticle(id);
  if (!article) notFound();

  // bind: updateArticle(id, 입력값)에서 id 자리를 미리 채운 새 함수를 만든다.
  const updateThisArticle = updateArticle.bind(null, article.id);

  return (
    <div className="mx-auto max-w-300 px-4 pt-4 pb-16 md:px-6 md:pt-6">
      <ArticleForm
        heading="게시글 수정"
        submitLabel="수정"
        action={updateThisArticle}
        initialValues={{ title: article.title, content: article.content }}
      />
    </div>
  );
}
