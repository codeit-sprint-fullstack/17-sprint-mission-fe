import axios from 'axios';
import { clearAuth, getAccessToken } from './auth';

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'https://panda-market-api.vercel.app';

export class ApiError extends Error {
  constructor(message, status = 0, details = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

export function cleanParams(params) {
  if (!params) return undefined;
  const cleaned = {};
  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') return;
    cleaned[key] = value;
  });
  return cleaned;
}

export function extractErrorMessage(data, status) {
  if (data) {
    if (typeof data.message === 'string' && data.message.trim()) return data.message;
    if (Array.isArray(data.messages) && data.messages.length > 0) {
      return data.messages.join('\n');
    }
  }
  if (status === 401) {
    return '로그인이 필요합니다. 로그인 후 다시 시도해주세요.';
  }
  if (status === 403) return '권한이 없어 요청을 처리할 수 없습니다.';
  if (status === 404) return '요청한 정보를 찾을 수 없습니다.';
  if (status === 400) return '입력한 내용을 다시 확인해주세요.';
  if (status >= 500) return '서버에 문제가 생겼어요. 잠시 후 다시 시도해주세요.';
  return `요청에 실패했습니다. (${status})`;
}

/**
 * 모든 API 요청이 거치는 axios 인스턴스.
 * - request interceptor: 브라우저 환경(typeof window !== 'undefined')에서 accessToken이 있으면
 *   모든 요청 헤더에 `Authorization: Bearer ${accessToken}`을 자동으로 첨부한다.
 * - response interceptor: 응답 본문(data)만 반환하고, 실패 응답은 일관된 ApiError로 변환한다.
 */
const api = axios.create({
  baseURL: API_BASE_URL.replace(/\/$/, ''),
  headers: { Accept: 'application/json' },
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  // SSR(서버 컴포넌트/프리렌더)에서는 window/localStorage가 없으므로 안전 가드로 건너뛴다.
  if (typeof window !== 'undefined') {
    const accessToken = getAccessToken();
    if (accessToken) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
  }
  return config;
});

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status ?? 0;
      const data = error.response?.data;

      // 인증이 필요한 요청이 401을 받으면 만료된 세션을 정리한다.
      if (status === 401 && typeof window !== 'undefined') {
        clearAuth();
      }

      const message =
        status === 0
          ? '네트워크 연결을 확인한 뒤 다시 시도해주세요.'
          : extractErrorMessage(data, status);

      return Promise.reject(new ApiError(message, status, data?.details ?? null));
    }
    return Promise.reject(error);
  },
);

export function getErrorMessage(error, fallback = '요청을 처리하지 못했어요. 잠시 후 다시 시도해주세요.') {
  if (error && typeof error.message === 'string' && error.message.trim()) return error.message;
  return fallback;
}

export default api;
