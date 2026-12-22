// 백엔드 주소. .env 의 NEXT_PUBLIC_API_BASE_URL 이 비어 있으면 목데이터를 사용합니다.
export const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? '';
export const USE_MOCK = BASE_URL === '';

// 실제 서버에 요청을 보내고, 실패하면 서버가 보낸 에러 메시지로 에러를 던집니다.
export async function request(path, { method = 'GET', body } = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.name || `요청 실패 (${response.status})`);
  }

  // 삭제 성공(204)은 응답 본문이 없습니다.
  return response.status === 204 ? null : response.json();
}

// { skip: 0, word: '' } → "skip=0" 처럼 값이 있는 것만 쿼리스트링으로 만듭니다.
export function toQuery(params) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') query.append(key, value);
  });
  return query.toString();
}
