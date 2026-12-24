const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL

export async function getArticles({
  page = 1,
  pageSize = 10,
  keyword = '',
} = {}) {
  const params = new URLSearchParams({ page, pageSize })

  if (keyword) params.set('keyword', keyword)

  const res = await fetch(`${BASE_URL}/articles?${params}`)

  if (!res.ok) throw new Error('게시글 목록을 불러오지 못했습니다')
  return res.json()
}

export async function getArticle(id) {
  const res = await fetch(`${BASE_URL}/articles/${id}`)

  // 없는 글이거나 잘못된 id면 null
  if (res.status === 404 || res.status === 400) return null
  if (!res.ok) throw new Error('게시글을 불러오지 못했습니다')
  return res.json()
}

async function sendArticle(url, method, values) {
  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  })
  const data = await res.json()

  if (!res.ok) throw new Error(data.message ?? '요청에 실패했습니다')
  return data
}

export function createArticle(values) {
  return sendArticle(`${BASE_URL}/articles`, 'POST', values)
}

export function updateArticle(id, values) {
  return sendArticle(`${BASE_URL}/articles/${id}`, 'PATCH', values)
}

export async function deleteArticle(id) {
  const res = await fetch(`${BASE_URL}/articles/${id}`, { method: 'DELETE' })

  if (!res.ok) throw new Error('게시글을 삭제하지 못했습니다')
}
