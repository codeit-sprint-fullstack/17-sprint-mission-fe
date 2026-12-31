import api from './api';

export function updateComment(commentId, content) {
  return api.patch(`/comments/${commentId}`, { content });
}

export function deleteComment(commentId) {
  return api.delete(`/comments/${commentId}`);
}
