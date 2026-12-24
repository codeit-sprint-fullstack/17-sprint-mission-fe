'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { deleteArticle, deleteComment, patchComment, postArticleComment, saveArticle } from '@/lib/api';

export async function submitArticle(id, previous, data) {
  const title = String(data.get('title') ?? '').trim();
  const content = String(data.get('content') ?? '').trim();
  if (!title || !content || title.length > 100 || content.length > 10000) {
    return '제목(100자 이내)과 내용(10,000자 이내)을 입력해 주세요.';
  }
  let article;
  try {
    article = await saveArticle(id, { title, content });
  } catch {
    return '게시글을 저장하지 못했습니다. 잠시 후 다시 시도해 주세요.';
  }
  revalidatePath('/articles');
  redirect('/articles/' + article.id);
}

export async function submitComment(id, previous, data) {
  const content = String(data.get('content') ?? '').trim();
  if (!content) return '댓글을 입력해 주세요.';
  try {
    await postArticleComment(id, content);
  } catch {
    return '댓글을 등록하지 못했습니다.';
  }
  revalidatePath('/articles/' + id);
  return null;
}

export async function removeArticle(id) {
  await deleteArticle(id);
  revalidatePath('/articles');
  redirect('/articles');
}

export async function updateComment(articleId, commentId, data) {
  const content = String(data.get('content') ?? '').trim();
  if (!content || content.length > 2000) return '댓글을 2,000자 이내로 입력해 주세요.';
  try {
    await patchComment(commentId, content);
  } catch {
    return '댓글을 수정하지 못했습니다. 잠시 후 다시 시도해 주세요.';
  }
  revalidatePath('/articles/' + articleId);
  return null;
}

export async function removeComment(articleId, commentId) {
  try {
    await deleteComment(commentId);
  } catch {
    return '댓글을 삭제하지 못했습니다. 잠시 후 다시 시도해 주세요.';
  }
  revalidatePath('/articles/' + articleId);
  return null;
}
