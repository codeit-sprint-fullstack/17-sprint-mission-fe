import { apiFetch } from './api';

export function getArticles({ page = 1, pageSize = 10, orderBy = 'recent', keyword } = {}) {
  return apiFetch('/articles', {
    query: {
      page,
      pageSize,
      orderBy,
      keyword: keyword && keyword.trim() ? keyword.trim() : undefined,
    },
    auth: false,
  });
}

export function getArticle(articleId) {
  return apiFetch(`/articles/${articleId}`, { auth: true });
}

export function createArticle({ title, content }) {
  return apiFetch('/articles', { method: 'POST', body: { title, content } });
}

export function updateArticle(articleId, { title, content }) {
  return apiFetch(`/articles/${articleId}`, { method: 'PATCH', body: { title, content } });
}

export function deleteArticle(articleId) {
  return apiFetch(`/articles/${articleId}`, { method: 'DELETE' });
}

export function getComments(articleId, { limit = 10, cursor } = {}) {
  return apiFetch(`/articles/${articleId}/comments`, {
    query: { limit, cursor },
    auth: false,
  });
}

export function createComment(articleId, content) {
  return apiFetch(`/articles/${articleId}/comments`, {
    method: 'POST',
    body: { content },
  });
}

export function updateComment(commentId, content) {
  return apiFetch(`/comments/${commentId}`, {
    method: 'PATCH',
    body: { content },
  });
}

export function deleteComment(commentId) {
  return apiFetch(`/comments/${commentId}`, { method: 'DELETE' });
}

export function signIn({ email, password }) {
  return apiFetch('/auth/signIn', { method: 'POST', body: { email, password }, auth: false });
}

export function signUp({ email, nickname, password, passwordConfirmation }) {
  return apiFetch('/auth/signUp', {
    method: 'POST',
    body: { email, nickname, password, passwordConfirmation },
    auth: false,
  });
}
