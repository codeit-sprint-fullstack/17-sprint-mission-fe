// 9999 보다 크면 "9999+" 로 줄여서 보여줍니다.
export const formatLikeCount = (count) => (count > 9999 ? '9999+' : String(count));

// "2024-04-16T..." → "2024. 04. 16"
export function formatDate(isoString) {
  const date = new Date(isoString);
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}. ${pad(date.getMonth() + 1)}. ${pad(date.getDate())}`;
}

// 댓글 작성 시간을 "방금 전", "3분 전", "1시간 전", "2일 전" 처럼 보여줍니다.
export function formatTimeAgo(isoString) {
  const minutes = Math.floor((Date.now() - new Date(isoString).getTime()) / 60000);
  if (minutes < 1) return '방금 전';
  if (minutes < 60) return `${minutes}분 전`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}시간 전`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}일 전`;
  return formatDate(isoString);
}
