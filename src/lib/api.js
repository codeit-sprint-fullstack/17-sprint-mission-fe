import {
  getMockArticles,
  getMockArticle,
  createMockArticle,
  updateMockArticle,
  deleteMockArticle,
  getMockArticleComments,
  createMockComment,
  updateMockComment,
  deleteMockComment,
  getMockProducts,
  createMockProduct,
} from './mock';

// 백엔드 주소. .env 의 NEXT_PUBLIC_API_BASE_URL 이 비어 있으면 목 데이터를 쓴다.
// 비어 있지 않으면 같은 함수가 그대로 실제 서버에 fetch 한다.
const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? '';
const USE_MOCK = BASE_URL === '';

// fetch 에 JSON 본문을 실어 보낼 때 쓰는 옵션
const jsonOptions = (method, body) => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

/* ---------------------------------- 게시글 --------------------------------- */

export async function getArticles({
  page = 1,
  pageSize = 10,
  orderBy = 'recent',
  keyword = '',
} = {}) {
  const query = new URLSearchParams({ page, pageSize, orderBy, keyword });
  const res = USE_MOCK
    ? Response.json(getMockArticles(query))
    : await fetch(`${BASE_URL}/articles?${query}`, { cache: 'no-store' });

  if (!res.ok) throw new Error('게시글 목록을 불러오지 못했습니다.');
  return res.json(); // { totalCount, list }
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

  if (res.status === 404) return null; // 없는 게시글
  if (!res.ok) throw new Error('게시글을 불러오지 못했습니다.');
  return res.json();
}

export async function postArticle({ title, content }) {
  const res = USE_MOCK
    ? Response.json(createMockArticle({ title, content }))
    : await fetch(`${BASE_URL}/articles`, jsonOptions('POST', { title, content }));

  if (!res.ok) throw new Error('게시글을 등록하지 못했습니다.');
  return res.json();
}

export async function patchArticle(id, { title, content }) {
  let res;
  if (USE_MOCK) {
    const article = updateMockArticle(id, { title, content });
    res = article
      ? Response.json(article)
      : Response.json({ message: 'Not Found' }, { status: 404 });
  } else {
    res = await fetch(
      `${BASE_URL}/articles/${id}`,
      jsonOptions('PATCH', { title, content })
    );
  }

  if (!res.ok) throw new Error('게시글을 수정하지 못했습니다.');
  return res.json();
}

export async function deleteArticle(id) {
  const res = USE_MOCK
    ? new Response(null, { status: deleteMockArticle(id) ? 204 : 404 })
    : await fetch(`${BASE_URL}/articles/${id}`, { method: 'DELETE' });

  if (!res.ok) throw new Error('게시글을 삭제하지 못했습니다.');
}

/* ----------------------------------- 댓글 ---------------------------------- */

export async function getArticleComments(articleId, limit = 10) {
  const query = new URLSearchParams({ limit });
  const res = USE_MOCK
    ? Response.json(getMockArticleComments(articleId, query))
    : await fetch(`${BASE_URL}/articles/${articleId}/comments?${query}`, {
        cache: 'no-store', // 항상 최신 댓글을 받는다
      });

  if (!res.ok) throw new Error('댓글 목록을 불러오지 못했습니다.');
  const { list } = await res.json();
  return list;
}

export async function postArticleComment(articleId, { content }) {
  const res = USE_MOCK
    ? Response.json(createMockComment(articleId, { content }))
    : await fetch(
        `${BASE_URL}/articles/${articleId}/comments`,
        jsonOptions('POST', { content })
      );

  if (!res.ok) throw new Error('댓글을 등록하지 못했습니다.');
  return res.json();
}

export async function patchComment(commentId, { content }) {
  let res;
  if (USE_MOCK) {
    const comment = updateMockComment(commentId, { content });
    res = comment
      ? Response.json(comment)
      : Response.json({ message: 'Not Found' }, { status: 404 });
  } else {
    res = await fetch(
      `${BASE_URL}/comments/${commentId}`,
      jsonOptions('PATCH', { content })
    );
  }

  if (!res.ok) throw new Error('댓글을 수정하지 못했습니다.');
  return res.json();
}

export async function deleteComment(commentId) {
  const res = USE_MOCK
    ? new Response(null, { status: deleteMockComment(commentId) ? 204 : 404 })
    : await fetch(`${BASE_URL}/comments/${commentId}`, { method: 'DELETE' });

  if (!res.ok) throw new Error('댓글을 삭제하지 못했습니다.');
}

/* ------------------------------ 중고마켓 상품 ------------------------------ */

export async function getProducts({
  page = 1,
  pageSize = 10,
  orderBy = 'recent',
  keyword = '',
} = {}) {
  const query = new URLSearchParams({ page, pageSize, orderBy, keyword });
  const res = USE_MOCK
    ? Response.json(getMockProducts(query))
    : await fetch(`${BASE_URL}/products?${query}`);

  if (!res.ok) throw new Error('상품 목록을 불러오지 못했습니다.');
  return res.json(); // { totalCount, list }
}

export async function postProduct(product) {
  const res = USE_MOCK
    ? Response.json(createMockProduct(product))
    : await fetch(`${BASE_URL}/products`, jsonOptions('POST', product));

  if (!res.ok) throw new Error('상품을 등록하지 못했습니다.');
  return res.json();
}
