const BASE_URL = "http://localhost:4000";

export async function getArticles({
  page = 1,
  pageSize = 10,
  orderBy = "recent",
  keyword = "",
} = {}) {
  const params = new URLSearchParams({
    page,
    pageSize,
    orderBy,
    keyword,
  });

  const res = await fetch(`${BASE_URL}/articles?${params}`);

  if (!res.ok) {
    throw new Error("게시글 조회 실패");
  }

  const data = await res.json();

  return data;
}

export async function getArticle(id) {
  const res = await fetch(`${BASE_URL}/articles/${id}`);

  if (!res.ok) {
    throw new Error("게시글 조회 실패");
  }
  const data = await res.json();

  return data;
}

export async function createArticle({ title, content }) {
  const res = await fetch(`${BASE_URL}/articles`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title, content }),
  });

  if (!res.ok) {
    throw new Error("게시글 작성 실패");
  }

  const data = await res.json();

  return data;
}

export async function updateArticle({ id, title, content }) {
  const res = await fetch(`${BASE_URL}/articles/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title, content }),
  });

  if (!res.ok) {
    throw new Error("게시글 수정 실패");
  }

  const data = await res.json();

  return data;
}

export async function getArticleComments({ postId, cursor, limit = 5 }) {
  const params = new URLSearchParams({
    limit,
  });

  if (cursor) {
    params.set("cursor", cursor);
  }

  const res = await fetch(`${BASE_URL}/articles/${postId}/comments?${params}`);

  if (!res.ok) {
    throw new Error("댓글 조회 실패");
  }

  const data = await res.json();

  return data;
}
