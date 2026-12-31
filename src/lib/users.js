import api from './api';

export function getMe() {
  return api.get('/users/me');
}
