const baseUrl = (process.env.ARTICLES_API_URL || 'http://127.0.0.1:3002').replace(/\/$/, '');

async function request(path, { method = 'GET', data, missing = false } = {}) {
  const response = await fetch(baseUrl + path, {
    method,
    cache: 'no-store',
    signal: AbortSignal.timeout(8000),
    ...(data && {
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }),
  });
  if (missing && response.status === 404) return null;
  if (!response.ok) throw new Error('게시글 API 요청에 실패했습니다.');
  if (response.status === 204) return;
  return response.json();
}

export function getArticles({ page = 1, pageSize = 10, keyword = '', orderBy = 'recent' } = {}) {
  const query = new URLSearchParams({ offset: (page - 1) * pageSize, limit: pageSize, keyword, orderBy });
  return request('/articles?' + query);
}

export function getArticle(id) {
  return request('/articles/' + encodeURIComponent(id), { missing: true });
}

export function saveArticle(id, data) {
  return id
    ? request('/articles/' + encodeURIComponent(id), { method: 'PATCH', data })
    : request('/articles', { method: 'POST', data });
}

export function deleteArticle(id) {
  return request('/articles/' + encodeURIComponent(id), { method: 'DELETE' });
}

export async function getArticleComments(id) {
  const { list } = await request('/articles/' + encodeURIComponent(id) + '/comments?limit=10');
  return list;
}

export function postArticleComment(id, content) {
  return request('/articles/' + encodeURIComponent(id) + '/comments', {
    method: 'POST', data: { content },
  });
}


export function patchComment(id, content) {
  return request('/comments/' + encodeURIComponent(id), { method: 'PATCH', data: { content } });
}

export function deleteComment(id) {
  return request('/comments/' + encodeURIComponent(id), { method: 'DELETE' });
}

export async function searchArticles({ page, pageSize, keyword }) {
  const batchSize = 100;
  const matching = [];
  const searchTerm = keyword.toLowerCase();
  let batch = 1;
  let result;
  do {
    result = await getArticles({ page: batch, pageSize: batchSize, keyword });
    matching.push(...result.list.filter(article => article.title.toLowerCase().includes(searchTerm)));
    batch += 1;
  } while (result.list.length === batchSize && (batch - 1) * batchSize < result.totalCount);

  return {
    list: matching.slice((page - 1) * pageSize, page * pageSize),
    totalCount: matching.length,
  };
}

export function getProducts({ offset, limit, keyword }) {
  return request('/products?' + new URLSearchParams({ offset, limit, keyword, orderBy: 'recent' }));
}

export function createProduct(data) {
  return request('/products', { method: 'POST', data });
}