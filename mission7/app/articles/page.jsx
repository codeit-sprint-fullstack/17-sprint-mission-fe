import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import ArticleMeta from './article-meta';
import { getArticles, searchArticles } from '@/lib/api';

function Card({ article, best }) {
  return <Link className={best ? 'card best-card' : 'card'} href={'/articles/' + article.id}>
    {best && <span className="best-label">🏅 Best</span>}
    <div className="card-summary">
      <h3>{article.title}</h3>
      <Image src="/images/laptop.svg" alt="" width={72} height={72} />
    </div>
    <ArticleMeta article={article} />
  </Link>;
}

export default async function Articles({ searchParams }) {
  const query = await searchParams;
  const keyword = typeof query.keyword === 'string' ? query.keyword.trim().slice(0, 100) : '';
  const page = Math.max(1, Math.min(1000000, parseInt(query.page, 10) || 1));
  const pageSize = 10;
  const [best, articles] = await Promise.all([
    getArticles({ pageSize: 3 }),
    keyword ? searchArticles({ page, pageSize, keyword }) : getArticles({ page, pageSize }),
  ]);
  const list = articles.list;
  const pages = Math.ceil(articles.totalCount / pageSize);
  const url = number => '/articles?' + new URLSearchParams({ keyword, page: number });

  if (page > Math.max(pages, 1)) redirect(url(Math.max(pages, 1)));

  return <main className="shell">
    <section><h1>베스트 게시글</h1>
      <div className="best-grid">{best.list.map(article => <Card key={article.id} article={article} best />)}</div>
    </section>
    <section className="board">
      <div className="heading"><h2>게시글</h2><Link className="button" href="/articles/new">글쓰기</Link></div>
      <form className="filters">
        <div className="search-field">
          <button className="search-button" type="submit" aria-label="검색"><span aria-hidden="true" /></button>
          <input type="search" name="keyword" aria-label="게시글 제목 검색" placeholder="검색할 상품을 입력해주세요" defaultValue={keyword} key={keyword} maxLength={100} />
        </div>
        <div className="sort-control">
          <span className="sort-icon" aria-hidden="true">⇅</span>
          <select name="order" aria-label="게시글 정렬"><option value="recent">최신순</option></select>
        </div>
      </form>
      {list.length ? list.map(article => <Card key={article.id} article={article} />) : <p className="empty">표시할 게시글이 없습니다.</p>}
      {pages > 1 && <nav className="pagination" aria-label="페이지 이동">
        {page > 1 && <Link href={url(page - 1)}>이전</Link>}
        <span>{page} / {pages}</span>
        {page < pages && <Link href={url(page + 1)}>다음</Link>}
      </nav>}
    </section>
  </main>;
}
