// 자유게시판(게시글 + 댓글) API
// USE_MOCK 이면 목데이터(mockDb), 아니면 실제 백엔드에 요청합니다. 두 경우 모두 같은 모양의 결과를 돌려줍니다.
import { USE_MOCK, request, toQuery } from './client';
import * as mock from './mock/mockDb';

// 게시글 목록: { count, data: [{ id, title, content, createdAt }] }
export function getArticles({ skip = 0, take = 10, orderBy, word } = {}) {
  if (USE_MOCK) return mock.listArticles({ skip, take, orderBy, word });
  return request(`/articles?${toQuery({ skip, take, orderBy, word })}`);
}

export function getArticle(id) {
  if (USE_MOCK) return mock.getArticle(id);
  return request(`/articles/${id}`);
}

export function createArticle({ title, content }) {
  if (USE_MOCK) return mock.createArticle({ title, content });
  return request('/articles', { method: 'POST', body: { title, content } });
}

export function updateArticle(id, { title, content }) {
  if (USE_MOCK) return mock.updateArticle(id, { title, content });
  return request(`/articles/${id}`, { method: 'PATCH', body: { title, content } });
}

export function deleteArticle(id) {
  if (USE_MOCK) return mock.deleteArticle(id);
  return request(`/articles/${id}`, { method: 'DELETE' });
}

// 댓글 목록: { nextCursor, data: [{ id, content, createdAt }] }
export function getArticleComments(articleId, { cursor, take = 10 } = {}) {
  if (USE_MOCK) return mock.listComments('articleId', articleId, { cursor, take });
  return request(`/articles/${articleId}/comments?${toQuery({ cursor, take })}`);
}

export function createArticleComment(articleId, { content }) {
  if (USE_MOCK) return mock.createComment('articleId', articleId, { content });
  return request(`/articles/${articleId}/comments`, { method: 'POST', body: { content } });
}

export function updateComment(commentId, { content }) {
  if (USE_MOCK) return mock.updateComment(commentId, { content });
  return request(`/comments/${commentId}`, { method: 'PATCH', body: { content } });
}

export function deleteComment(commentId) {
  if (USE_MOCK) return mock.deleteComment(commentId);
  return request(`/comments/${commentId}`, { method: 'DELETE' });
}
