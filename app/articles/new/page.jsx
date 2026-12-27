import ArticleForm from '@/components/ArticleForm';
import { createArticle } from '../actions';

export const metadata = {
  title: '게시글 쓰기 | 판다마켓',
};

export default function NewArticlePage() {
  return (
    <div className="mx-auto max-w-300 px-4 pt-4 pb-16 md:px-6 md:pt-6">
      <ArticleForm heading="게시글 쓰기" action={createArticle} />
    </div>
  );
}
