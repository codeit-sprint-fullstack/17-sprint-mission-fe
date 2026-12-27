'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import {
  deleteArticle,
  deleteComment,
  patchArticle,
  patchComment,
  postArticle,
  postArticleComment,
} from '@/lib/api';

// 브라우저가 아니라 Next.js 서버에서 실행된다. 그래서 백엔드 CORS 설정이 필요 없다.
export async function createArticle({ title, content }) {
  const trimmed = { title: title.trim(), content: content.trim() };
  if (!trimmed.title || !trimmed.content) {
    return { error: '제목과 내용을 모두 입력해주세요.' };
  }

  let article;
  try {
    article = await postArticle(trimmed);
  } catch (error) {
    return { error: error.message };
  }

  // 목록에 새 글이 보이도록 하고, 방금 만든 글의 상세 페이지로 이동한다.
  // redirect는 내부적으로 에러를 던져서 이동하므로 try 밖에서 부른다.
  revalidatePath('/articles');
  redirect(`/articles/${article.id}`);
}

export async function removeArticle(id) {
  try {
    await deleteArticle(id);
  } catch (error) {
    return { error: error.message };
  }

  revalidatePath('/articles');
  redirect('/articles');
}

// 수정 페이지에서 updateArticle.bind(null, id)로 id를 미리 채워서 넘긴다.
export async function updateArticle(id, { title, content }) {
  const trimmed = { title: title.trim(), content: content.trim() };
  if (!trimmed.title || !trimmed.content) {
    return { error: '제목과 내용을 모두 입력해주세요.' };
  }

  try {
    await patchArticle(id, trimmed);
  } catch (error) {
    return { error: error.message };
  }

  revalidatePath('/articles');
  revalidatePath(`/articles/${id}`);
  redirect(`/articles/${id}`);
}

// 댓글은 페이지를 이동하지 않는다. 상세 페이지를 다시 그려서 새 댓글이 보이게 한다.
export async function createComment(articleId, content) {
  const trimmed = content.trim();
  if (!trimmed) return { error: '댓글을 입력해주세요.' };

  try {
    await postArticleComment(articleId, { content: trimmed });
  } catch (error) {
    return { error: error.message };
  }

  revalidatePath(`/articles/${articleId}`);
  return { ok: true };
}

// articleId는 어느 상세 페이지를 다시 그릴지 알려 주려고 받는다.
export async function updateComment(articleId, commentId, content) {
  const trimmed = content.trim();
  if (!trimmed) return { error: '댓글을 입력해주세요.' };

  try {
    await patchComment(commentId, { content: trimmed });
  } catch (error) {
    return { error: error.message };
  }

  revalidatePath(`/articles/${articleId}`);
  return { ok: true };
}

export async function removeComment(articleId, commentId) {
  try {
    await deleteComment(commentId);
  } catch (error) {
    return { error: error.message };
  }

  revalidatePath(`/articles/${articleId}`);
  return { ok: true };
}
