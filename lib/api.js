const BASE_URL = "/api";
async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
    cache: "no-store",
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || "요청을 처리하지 못했습니다.");
  }
  return response.status === 204 ? null : response.json();
}
export const getArticles = (params = {}, options = {}) =>
  request(`/articles?${new URLSearchParams(params)}`, options);
export const getArticle = (id, options) => request(`/articles/${id}`, options);
export const postArticle = (data) =>
  request("/articles", { method: "POST", body: JSON.stringify(data) });
export const patchArticle = (id, data) =>
  request(`/articles/${id}`, { method: "PATCH", body: JSON.stringify(data) });
export const deleteArticle = (id) =>
  request(`/articles/${id}`, { method: "DELETE" });
export const getArticleComments = async (id, options) =>
  (await request(`/articles/${id}/comments`, options)).list;
export const postArticleComment = (id, data) =>
  request(`/articles/${id}/comments`, {
    method: "POST",
    body: JSON.stringify(data),
  });
export const patchArticleComment = (id, commentId, data) =>
  request(`/articles/${id}/comments/${commentId}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
export const deleteArticleComment = (id, commentId) =>
  request(`/articles/${id}/comments/${commentId}`, { method: "DELETE" });
