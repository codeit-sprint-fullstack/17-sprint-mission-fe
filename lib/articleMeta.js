export const DEFAULT_ARTICLE_IMAGE = '/images/laptop.svg';

const NICKNAMES = ['총명한판다', '똑똑한판다', '느긋한판다', '용감한판다', '귀여운판다'];

// 내 API에는 닉네임과 좋아요 수가 없어서, id로 항상 같은 임의값을 만든다.
export function getFakeMeta(id) {
  let hash = 0;
  for (const char of String(id)) {
    hash = (hash * 31 + char.charCodeAt(0)) % 100000;
  }
  return {
    nickname: NICKNAMES[hash % NICKNAMES.length],
    likeCount: hash % 10000,
  };
}

// '2026-12-05T09:03:58.909Z' → '2026. 12. 05'
export function formatDate(isoString) {
  const date = new Date(isoString);
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}. ${month}. ${day}`;
}

// 정렬 드롭다운 항목. 백엔드가 지원하는 정렬이 생기면 여기에 추가한다.
export const SORT_OPTIONS = [{ value: 'recent', label: '최신 순' }];
export const DEFAULT_SORT = SORT_OPTIONS[0].value;

// 주소에 이상한 값이 들어와도 지원하는 정렬만 쓴다.
export function toSortValue(value) {
  return SORT_OPTIONS.some((option) => option.value === value) ? value : DEFAULT_SORT;
}

// 댓글 시간: '방금 전', '5분 전', '3시간 전', '2일 전', 일주일이 넘으면 날짜
export function formatRelativeTime(isoString) {
  const minutes = Math.floor((Date.now() - new Date(isoString).getTime()) / 60000);
  if (minutes < 1) return '방금 전';
  if (minutes < 60) return `${minutes}분 전`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}시간 전`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}일 전`;
  return formatDate(isoString);
}
