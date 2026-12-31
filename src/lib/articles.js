import api, { cleanParams } from './api';

export function getArticles({ page = 1, pageSize = 10, orderBy = 'recent', keyword } = {}) {
  return api.get('/articles', {
    params: cleanParams({
      page,
      pageSize,
      orderBy,
      keyword: keyword && keyword.trim() ? keyword.trim() : undefined,
    }),
  });
}

export function getArticle(articleId) {
  return api.get(`/articles/${articleId}`);
}

export function createArticle({ title, content }) {
  return api.post('/articles', { title, content });
}

export function updateArticle(articleId, { title, content }) {
  return api.patch(`/articles/${articleId}`, { title, content });
}

export function deleteArticle(articleId) {
  return api.delete(`/articles/${articleId}`);
}

export function getArticleComments(articleId, { limit = 10, cursor } = {}) {
  return api.get(`/articles/${articleId}/comments`, {
    params: cleanParams({ limit, cursor }),
  });
}

export function createArticleComment(articleId, content) {
  return api.post(`/articles/${articleId}/comments`, { content });
}

export function signIn({ email, password }) {
  return api.post('/auth/signIn', { email, password });
}

export function signUp({ email, nickname, password, passwordConfirmation }) {
  return api.post('/auth/signUp', { email, nickname, password, passwordConfirmation });
}
