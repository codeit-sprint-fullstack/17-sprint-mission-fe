'use client';

import { useSyncExternalStore } from 'react';
import { AUTH_CHANGE_EVENT, getAccessToken, getUser } from './auth';

let cachedRawUser = null;
let cachedUser = null;

function getUserSnapshot() {
  if (!getAccessToken()) return null;
  const user = getUser();
  const raw = JSON.stringify(user);
  if (raw !== cachedRawUser) {
    cachedRawUser = raw;
    cachedUser = user;
  }
  return cachedUser;
}

function getLoggedInSnapshot() {
  return Boolean(getAccessToken());
}

function getServerSnapshot() {
  return null;
}

function getServerLoggedInSnapshot() {
  return false;
}

function subscribe(callback) {
  window.addEventListener(AUTH_CHANGE_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(AUTH_CHANGE_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

export function useAuthUser() {
  return useSyncExternalStore(subscribe, getUserSnapshot, getServerSnapshot);
}

export function useIsLoggedIn() {
  return useSyncExternalStore(subscribe, getLoggedInSnapshot, getServerLoggedInSnapshot);
}
