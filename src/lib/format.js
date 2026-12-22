export const DEFAULT_ARTICLE_IMAGE = '/images/default-article.svg';
export const DEFAULT_AVATAR_IMAGE = '/images/default-avatar.svg';
export const FALLBACK_NICKNAME = '판다유저';
export const FALLBACK_LIKE_COUNT = 0;

function pickFirst(...values) {
  return values.find((value) => value !== undefined && value !== null && value !== '');
}

export function getItemId(item) {
  if (!item || typeof item !== 'object') return undefined;
  return pickFirst(item.id, item.articleId, item.article_id, item._id);
}

export function getItemTitle(item) {
  const title = item && typeof item === 'object' ? pickFirst(item.title, item.name) : undefined;
  return typeof title === 'string' && title.trim() ? title : '제목 없음';
}

export function getItemContent(item) {
  if (!item || typeof item !== 'object') return '';
  const content = pickFirst(item.content, item.description);
  return typeof content === 'string' ? content : '';
}

export function formatDate(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}. ${month}. ${day}`;
}

export function formatRelativeTime(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const diff = Date.now() - date.getTime();
  if (diff <= 0) return '방금 전';
  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;
  if (diff < minute) return '방금 전';
  if (diff < hour) return `${Math.floor(diff / minute)}분 전`;
  if (diff < day) return `${Math.floor(diff / hour)}시간 전`;
  if (diff < 7 * day) return `${Math.floor(diff / day)}일 전`;
  return formatDate(value);
}

export function getCreatedAt(item) {
  if (!item || typeof item !== 'object') return '';
  return pickFirst(item.createdAt, item.created_at) || '';
}

export function getWriterNickname(writer) {
  if (typeof writer === 'string' && writer.trim()) return writer.trim();
  if (writer && typeof writer === 'object') {
    const nickname = pickFirst(writer.nickname, writer.name, writer.username, writer.userName);
    if (typeof nickname === 'string' && nickname.trim()) return nickname.trim();
  }
  return FALLBACK_NICKNAME;
}

export function getArticleWriter(article) {
  if (!article || typeof article !== 'object') return null;
  return pickFirst(article.writer, article.author, article.user) || null;
}

export function getLikeCount(value) {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return FALLBACK_LIKE_COUNT;
}

export function resolveArticleImage(image) {
  if (typeof image === 'string' && image.trim()) return image.trim();
  return DEFAULT_ARTICLE_IMAGE;
}

export function getArticleImage(article) {
  if (!article || typeof article !== 'object') return DEFAULT_ARTICLE_IMAGE;
  return resolveArticleImage(pickFirst(article.image, article.articleImage, article.imageUrl));
}

export function resolveAvatarImage(image) {
  if (typeof image === 'string' && image.trim()) return image.trim();
  return DEFAULT_AVATAR_IMAGE;
}

export function normalizeArticle(raw) {
  if (!raw || typeof raw !== 'object') return null;
  return {
    ...raw,
    id: getItemId(raw),
    title: getItemTitle(raw),
    content: getItemContent(raw),
    image: getArticleImage(raw),
    likeCount: getLikeCount(pickFirst(raw.likeCount, raw.like_count, raw.likes, raw.favoriteCount)),
    createdAt: getCreatedAt(raw),
    writer: getArticleWriter(raw),
  };
}

export function normalizeComment(raw) {
  if (!raw || typeof raw !== 'object') return null;
  return {
    ...raw,
    id: getItemId(raw),
    content: getItemContent(raw),
    createdAt: getCreatedAt(raw),
    writer: getArticleWriter(raw),
    updatedAt: pickFirst(raw.updatedAt, raw.updated_at) || '',
  };
}
