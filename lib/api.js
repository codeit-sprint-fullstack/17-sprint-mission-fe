import {
  articleCommentsMockData,
  articlesMockData,
  getMockArticles,
  getMockArticle,
  createMockArticle,
  getMockArticleComments,
  createMockComment,
} from './mock';

// 내 백엔드(미션 6) 주소. 다른 주소를 쓰려면 NEXT_PUBLIC_API_URL로 바꾼다.
const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000/api';
// NEXT_PUBLIC_USE_MOCK=true 이면 서버 없이 목 데이터를 쓴다.
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === 'true';

export async function getArticles({
  offset = 0,
  limit = 10,
  orderBy = 'recent',
  keyword = '',
} = {}) {
  let res;
  if (USE_MOCK) {
    // 목 데이터는 page/pageSize 방식이라 offset/limit을 바꿔서 넘긴다.
    const page = Math.floor(offset / limit) + 1;
    const query = new URLSearchParams({ page, pageSize: limit, orderBy, keyword });
    res = Response.json(getMockArticles(query));
  } else {
    const query = new URLSearchParams({ offset, limit, orderBy, keyword });
    res = await fetch(`${BASE_URL}/articles?${query}`, { cache: 'no-store' });
  }

  if (!res.ok) throw new Error('게시글 목록을 불러오지 못했습니다.');
  return res.json(); // { list, totalCount }
}

export async function getArticle(id) {
  let res;
  if (USE_MOCK) {
    const article = getMockArticle(id);
    res = article
      ? Response.json(article)
      : Response.json({ message: 'Not Found' }, { status: 404 });
  } else {
    res = await fetch(`${BASE_URL}/articles/${id}`, { cache: 'no-store' });
  }

  // 404: 없는 게시글, 400: UUID 모양이 아닌 id → 둘 다 "없는 글"로 본다.
  if (res.status === 404 || res.status === 400) return null;
  if (!res.ok) throw new Error('게시글을 불러오지 못했습니다.');
  return res.json(); // { id, title, content, createdAt }
}

export async function postArticle({ title, content }) {
  let res;
  if (USE_MOCK) {
    res = Response.json(createMockArticle({ title, content }));
  } else {
    res = await fetch(`${BASE_URL}/articles`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content }),
    });
  }

  if (!res.ok) throw new Error('게시글을 등록하지 못했습니다.');
  return res.json(); // { id, title, content, createdAt }
}

export async function patchArticle(id, { title, content }) {
  let res;
  if (USE_MOCK) {
    // 강사님 목데이터에는 수정 함수가 없어서 배열의 글을 직접 바꾼다.
    const article = articlesMockData.find((item) => item.id === Number(id));
    if (article) Object.assign(article, { title, content, updatedAt: new Date().toISOString() });
    res = article
      ? Response.json(article)
      : Response.json({ message: 'Not Found' }, { status: 404 });
  } else {
    res = await fetch(`${BASE_URL}/articles/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content }),
    });
  }

  if (!res.ok) throw new Error('게시글을 수정하지 못했습니다.');
  return res.json(); // 수정된 게시글
}

export async function deleteArticle(id) {
  let res;
  if (USE_MOCK) {
    // 강사님 목데이터에는 삭제 함수가 없어서 배열에서 직접 뺀다.
    const index = articlesMockData.findIndex((article) => article.id === Number(id));
    if (index !== -1) articlesMockData.splice(index, 1);
    res = new Response(null, { status: index === -1 ? 404 : 204 });
  } else {
    res = await fetch(`${BASE_URL}/articles/${id}`, { method: 'DELETE' });
  }

  // 성공하면 204 No Content: 본문이 없으니 res.json()을 부르지 않는다.
  if (!res.ok) throw new Error('게시글을 삭제하지 못했습니다.');
}

// 내 API는 cursor 방식: 다음 묶음을 받으려면 응답의 nextCursor를 cursor로 넘긴다.
export async function getArticleComments(articleId, { cursor, limit = 10 } = {}) {
  const query = new URLSearchParams({ limit });
  if (cursor) query.set('cursor', cursor);

  let res;
  if (USE_MOCK) {
    res = Response.json(getMockArticleComments(articleId, query));
  } else {
    res = await fetch(`${BASE_URL}/articles/${articleId}/comments?${query}`, {
      cache: 'no-store', // 항상 최신 댓글을 받는다
    });
  }

  if (!res.ok) throw new Error('댓글 목록을 불러오지 못했습니다.');
  return res.json(); // { list, nextCursor }
}

export async function postArticleComment(articleId, { content }) {
  let res;
  if (USE_MOCK) {
    res = Response.json(createMockComment(articleId, { content }));
  } else {
    res = await fetch(`${BASE_URL}/articles/${articleId}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content }),
    });
  }

  if (!res.ok) throw new Error('댓글을 등록하지 못했습니다.');
  return res.json(); // { id, content, createdAt }
}

// 목데이터 모드에서 댓글 id로 댓글이 들어 있는 배열과 위치를 찾는다.
function findMockComment(commentId) {
  for (const list of Object.values(articleCommentsMockData)) {
    const index = list.findIndex((comment) => String(comment.id) === String(commentId));
    if (index !== -1) return { list, index };
  }
  return null;
}

export async function patchComment(commentId, { content }) {
  let res;
  if (USE_MOCK) {
    const found = findMockComment(commentId);
    if (found) Object.assign(found.list[found.index], { content, updatedAt: new Date().toISOString() });
    res = found
      ? Response.json(found.list[found.index])
      : Response.json({ message: 'Not Found' }, { status: 404 });
  } else {
    res = await fetch(`${BASE_URL}/comments/${commentId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content }),
    });
  }

  if (!res.ok) throw new Error('댓글을 수정하지 못했습니다.');
  return res.json(); // 수정된 댓글
}

export async function deleteComment(commentId) {
  let res;
  if (USE_MOCK) {
    const found = findMockComment(commentId);
    if (found) found.list.splice(found.index, 1);
    res = new Response(null, { status: found ? 204 : 404 });
  } else {
    res = await fetch(`${BASE_URL}/comments/${commentId}`, { method: 'DELETE' });
  }

  // 성공하면 204 No Content: 본문이 없으니 res.json()을 부르지 않는다.
  if (!res.ok) throw new Error('댓글을 삭제하지 못했습니다.');
}
