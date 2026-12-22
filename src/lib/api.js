import { clearAuth, getAccessToken } from './auth';

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'https://panda-market-api.vercel.app';

export class ApiError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

function buildUrl(path, query) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = new URL(`${API_BASE_URL.replace(/\/$/, '')}${normalizedPath}`);
  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value === undefined || value === null || value === '') return;
      url.searchParams.set(key, String(value));
    });
  }
  return url.toString();
}

function extractErrorMessage(data, status) {
  if (status === 401) {
    return '로그인이 필요합니다. 로그인 후 다시 시도해주세요.';
  }
  if (data) {
    if (typeof data.message === 'string' && data.message.trim()) return data.message;
    if (Array.isArray(data.messages) && data.messages.length > 0) {
      return data.messages.join('\n');
    }
  }
  if (status === 404) return '요청한 정보를 찾을 수 없습니다.';
  if (status === 400) return '입력한 내용을 다시 확인해주세요.';
  if (status >= 500) return '서버에 문제가 생겼어요. 잠시 후 다시 시도해주세요.';
  return `요청에 실패했습니다. (${status})`;
}

export async function apiFetch(
  path,
  { method = 'GET', body, query, auth = true, headers: customHeaders } = {},
) {
  const headers = { Accept: 'application/json', ...customHeaders };
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  if (auth) {
    const token = getAccessToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(buildUrl(path, query), {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      cache: 'no-store',
    });
  } catch {
    throw new ApiError('네트워크 연결을 확인한 뒤 다시 시도해주세요.', 0);
  }

  let data = null;
  const text = await response.text();
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
  }

  if (!response.ok) {
    if (response.status === 401 && auth) clearAuth();
    throw new ApiError(extractErrorMessage(data, response.status), response.status);
  }

  return data;
}
