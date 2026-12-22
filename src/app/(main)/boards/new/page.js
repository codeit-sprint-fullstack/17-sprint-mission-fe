import ArticleFormPage from '@/views/ArticleFormPage/ArticleFormPage';
import { createArticleAction } from '../actions';

export const metadata = { title: '게시글 쓰기 | 판다마켓' };

export default function NewArticlePage() {
  return <ArticleFormPage heading="게시글 쓰기" action={createArticleAction} />;
}
