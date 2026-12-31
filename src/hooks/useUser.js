'use client';

import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/lib/queryKeys';
import { STALE_TIME } from '@/lib/queryClient';
import { useIsLoggedIn } from '@/lib/useAuth';
import { getMe } from '@/lib/users';

/**
 * 인가된 사용자 정보(GET /users/me)를 React Query로 조회한다.
 * localStorage에 accessToken이 있을 때만 요청한다.
 */
export function useMe() {
  const loggedIn = useIsLoggedIn();
  return useQuery({
    queryKey: queryKeys.me,
    queryFn: getMe,
    enabled: loggedIn,
    staleTime: STALE_TIME.long,
  });
}
