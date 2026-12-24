'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import * as api from './api';

function validId(id) {
  return Number.isInteger(id) && id > 0 && id <= 2147483647;
}

function field(form, name) {
  const value = form.get(name);
  return typeof value === 'string' ? value.trim().replace(/\r\n?/g, '\n') : '';
}

export async function savePost(id, form) {
  const title = field(form, 'title');
  const content = field(form, 'content');
  if (!title || !content) return '제목과 내용을 모두 입력해주세요.';
  if (id !== null && !validId(id)) return '게시글 번호를 확인해주세요.';
  let saved;
  try {
    saved = id
      ? await api.patchArticle(id, { title, content })
      : await api.postArticle({ title, content });
  } catch {
    return '저장하지 못했습니다. 게시글과 서버 상태를 확인해주세요.';
  }
  revalidatePath('/community');
  revalidatePath('/community/' + saved.id);
  redirect('/community/' + saved.id);
}

export async function removePost(id) {
  if (!validId(id)) return '게시글 번호를 확인해주세요.';
  try {
    await api.deleteArticle(id);
  } catch {
    return '게시글을 삭제하지 못했습니다. 다시 시도해주세요.';
  }
  revalidatePath('/community');
  revalidatePath('/community/' + id);
  redirect('/community');
}

async function changeComment(id, commentId, content) {
  if (!validId(id)) return '게시글을 찾지 못했습니다.';
  try {
    if (commentId === null) {
      await api.postArticleComment(id, content);
    } else {
      const comments = await api.getArticleComments(id);
      if (!comments.some(item => item.id === commentId)) return '댓글을 찾지 못했습니다.';
      if (content === null) await api.deleteComment(id, commentId);
      else await api.patchComment(id, commentId, content);
    }
  } catch {
    return '댓글을 처리하지 못했습니다. 다시 시도해주세요.';
  }
  revalidatePath('/community/' + id);
  return '';
}

export async function saveComment(id, commentId, form) {
  const content = field(form, 'content');
  if (!content) return '댓글을 입력해주세요.';
  return changeComment(id, commentId, content);
}

export async function removeComment(id, commentId) {
  if (!validId(commentId)) return '댓글을 찾지 못했습니다.';
  return changeComment(id, commentId, null);
}
