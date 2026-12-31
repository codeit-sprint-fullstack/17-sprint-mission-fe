import { QueryClient } from '@tanstack/react-query';
import { ApiError } from './api';

export const STALE_TIME = {
  short: 1000 * 30,
  default: 1000 * 60,
  long: 1000 * 60 * 5,
};

export const GC_TIME = 1000 * 60 * 5;

export const PRODUCT_LIST_REFETCH_INTERVAL = 1000 * 60;

export function shouldRetryQuery(failureCount, error) {
  // 4xx(인증/권한/없는 데이터/잘못된 요청)는 다시 시도해도 결과가 같으므로 재시도하지 않는다.
  if (error instanceof ApiError && error.status >= 400 && error.status < 500) return false;
  return failureCount < 2;
}

export function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: STALE_TIME.default,
        gcTime: GC_TIME,
        refetchOnWindowFocus: true,
        refetchOnReconnect: true,
        retry: shouldRetryQuery,
      },
      mutations: {
        retry: false,
      },
    },
  });
}
