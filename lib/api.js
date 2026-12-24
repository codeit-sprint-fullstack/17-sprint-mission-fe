import * as mock from './mock';

const server = (process.env.MISSION6_API_URL || 'http://127.0.0.1:41773').replace(/\/$/, '');

async function request(path, method = 'GET', values) {
  const response = await fetch(server + path, {
    method,
    cache: 'no-store',
    signal: AbortSignal.timeout(8000),
    ...(values && {
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    }),
  });
  if (response.status === 404 && method === 'GET') return null;
  if (!response.ok) throw new Error('요청을 처리하지 못했습니다.');
  return response.status === 204 ? null : response.json();
}

// 미션 6에는 작성자와 좋아요가 없어 같은 글에는 같은 표시값을 사용한다.
function withProfile(item) {
  if (item.writer) return item;
  const sample = mock.articlesMockData.find(post => post.id === item.id);
  return {
    ...item, writer: sample?.writer ?? mock.articlesMockData[0].writer,
    likeCount: sample?.likeCount ?? 0, image: sample?.image ?? null,
  };
}

async function loadPosts(keyword, take) {
  const rows = [];
  const query = new URLSearchParams({ orderBy: 'recent', take });
  if (keyword) query.set('keyword', keyword);
  do {
    query.set('skip', rows.length);
    const { data, count } = await request('/articles?' + query);
    rows.push(...data);
    if (!data.length || rows.length >= count || take === 3) break;
  } while (true);
  return rows.map(withProfile);
}

export async function getArticles({ keyword = '', orderBy = 'recent', best = false } = {}) {
  const rows = await loadPosts(keyword, best ? 3 : 100);
  const list = rows.filter(post => post.title.toLowerCase().includes(keyword.toLowerCase()));
  if (orderBy === 'like') list.sort((a, b) => b.likeCount - a.likeCount);
  return best ? list.slice(0, 3) : list;
}

export async function getArticle(id) {
  const post = await request('/articles/' + id);
  return post && withProfile(post);
}

export async function postArticle(values) {
  return request('/articles', 'POST', values);
}

export async function patchArticle(id, values) {
  return request('/articles/' + id, 'PATCH', values);
}

export async function deleteArticle(id) {
  return request('/articles/' + id, 'DELETE');
}

export async function getArticleComments(id) {
  const readAt = Date.now();
  const comments = [];
  const query = new URLSearchParams({ limit: 100 });
  while (true) {
    const page = await request('/articles/' + id + '/comments?' + query);
    if (!page) break;
    comments.push(...page.list);
    if (!page.nextCursor || !page.list.length) break;
    if (query.get('cursor') === String(page.nextCursor)) throw new Error('댓글 순서를 확인해주세요.');
    query.set('cursor', page.nextCursor);
  }
  const samples = mock.articleCommentsMockData[id] ?? [];
  return comments.map(item => {
    const sample = samples[samples.length - item.id];
    const writer = item.writer ?? sample?.writer ?? mock.articlesMockData[0].writer;
    return { ...item, writer, readAt };
  });
}

export async function postArticleComment(id, content) {
  return request('/articles/' + id + '/comments', 'POST', { content });
}

export async function patchComment(id, commentId, content) {
  return request('/comments/' + commentId, 'PATCH', { content });
}

export async function deleteComment(id, commentId) {
  return request('/comments/' + commentId, 'DELETE');
}
