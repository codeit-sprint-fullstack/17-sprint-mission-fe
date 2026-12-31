export const ACCESS_TOKEN_KEY = 'accessToken';
export const REFRESH_TOKEN_KEY = 'refreshToken';
export const USER_KEY = 'user';
export const AUTH_CHANGE_EVENT = 'panda-auth-change';

export function getAccessToken() {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(ACCESS_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function getRefreshToken() {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(REFRESH_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function getUser() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(USER_KEY);
    if (!raw) return null;
    const user = JSON.parse(raw);
    return user && typeof user === 'object' ? user : null;
  } catch {
    return null;
  }
}

export function isLoggedIn() {
  return Boolean(getAccessToken());
}

function notifyAuthChange() {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
}

export function saveAuth({ accessToken, refreshToken, user }) {
  if (typeof window === 'undefined') return;
  try {
    if (accessToken) window.localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
    if (refreshToken) window.localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
    if (user) window.localStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch {
    // 저장소를 쓸 수 없는 환경이면 로그인 상태를 유지하지 못한다.
  }
  notifyAuthChange();
}

export function updateStoredUser(patch) {
  if (typeof window === 'undefined') return;
  const current = getUser();
  if (!current) return;
  try {
    window.localStorage.setItem(USER_KEY, JSON.stringify({ ...current, ...patch }));
  } catch {
    // ignore
  }
  notifyAuthChange();
}

export function clearAuth() {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(ACCESS_TOKEN_KEY);
    window.localStorage.removeItem(REFRESH_TOKEN_KEY);
    window.localStorage.removeItem(USER_KEY);
  } catch {
    // ignore
  }
  notifyAuthChange();
}
