const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL

async function send(url, method, body) {
  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  })

  if (res.status === 204) return null
  const data = await res.json()

  if (!res.ok) throw new Error(data.message ?? '요청에 실패했습니다')
  return data
}

export async function getComments(articleId) {
  const res = await fetch(`${BASE_URL}/articles/${articleId}/comments`)

  if (!res.ok) throw new Error('댓글을 불러오지 못했습니다')
  return res.json()
}

export function createComment(articleId, content) {
  return send(`${BASE_URL}/articles/${articleId}/comments`, 'POST', { content })
}

export function updateComment(id, content) {
  return send(`${BASE_URL}/comments/${id}`, 'PATCH', { content })
}

export function deleteComment(id) {
  return send(`${BASE_URL}/comments/${id}`, 'DELETE')
}
