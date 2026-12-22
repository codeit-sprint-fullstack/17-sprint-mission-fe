'use server';

// 게시글·댓글을 만들고 고치고 지우는 서버 액션.
// 목 데이터는 서버 메모리에 있으므로 등록·수정·삭제는 꼭 서버에서 해야 목록에 반영된다. (기본 코드 README 참고)
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import {
  postArticle,
  patchArticle,
  deleteArticle,
  postArticleComment,
  patchComment,
  deleteComment,
} from '@/lib/api';

// 폼에서 받은 글자의 앞뒤 공백을 지운다. 비어 있으면 에러 (화면을 거치지 않은 요청도 막기 위해)
function readText(value, label) {
  const text = String(value ?? '').trim();
  if (!text) throw new Error(`${label}을(를) 입력해 주세요.`);
  return text;
}

export async function createArticleAction(formData) {
  const article = await postArticle({
    title: readText(formData.get('title'), '제목'),
    content: readText(formData.get('content'), '내용'),
  });
  revalidatePath('/boards');
  redirect(`/boards/${article.id}`); // 등록하면 상세 페이지로 이동
}

// id 는 화면에서 updateArticleAction.bind(null, id) 로 미리 넣어 둔다
export async function updateArticleAction(id, formData) {
  await patchArticle(id, {
    title: readText(formData.get('title'), '제목'),
    content: readText(formData.get('content'), '내용'),
  });
  revalidatePath('/boards');
  revalidatePath(`/boards/${id}`);
  redirect(`/boards/${id}`);
}

export async function deleteArticleAction(id) {
  await deleteArticle(id);
  revalidatePath('/boards');
  redirect('/boards');
}

export async function createCommentAction(articleId, formData) {
  await postArticleComment(articleId, {
    content: readText(formData.get('content'), '댓글'),
  });
  revalidatePath(`/boards/${articleId}`);
}

export async function updateCommentAction(articleId, commentId, content) {
  await patchComment(commentId, { content: readText(content, '댓글') });
  revalidatePath(`/boards/${articleId}`);
}

export async function deleteCommentAction(articleId, commentId) {
  await deleteComment(commentId);
  revalidatePath(`/boards/${articleId}`);
}
