export default function ArticleMeta({ article }) {
  const names = ['총명한판다', '똑똑한판다', '느긋한판다'];
  const index = [...String(article.id)].reduce((sum, character) => sum + character.charCodeAt(0), 0);
  return <div className="meta">
    <span className="author">{names[index % names.length]}</span>
    <span className="likes">♡ {index % 137}</span>
    <time dateTime={article.createdAt}>{article.createdAt.slice(0, 10).replaceAll('-', '. ')}</time>
  </div>;
}
