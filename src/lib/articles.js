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
