const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL

export async function getProducts({
  page = 1,
  pageSize = 10,
  keyword,
  signal,
} = {}) {
  const params = new URLSearchParams({ page, pageSize })

  if (keyword) params.set('keyword', keyword)

  const res = await fetch(`${BASE_URL}/products?${params}`, { signal })

  if (!res.ok) throw new Error('상품을 불러오지 못했습니다')
  return res.json()
}

export async function createProduct(body) {
  const res = await fetch(`${BASE_URL}/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await res.json()

  if (!res.ok) throw new Error(data.message ?? '상품을 등록하지 못했어요.')
  return data
}
