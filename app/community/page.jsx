import Link from 'next/link';
import Image from 'next/image';
import { getArticles } from '@/lib/api';
import BoardTools from '@/components/BoardTools';
import { Author, DateLabel, Likes } from '@/components/PostInfo';

function Thumbnail({ post, best = false }) {
  const file = best ? 'photo_best.png' : 'photo_list.png';
  const src = post.image ? '/images/' + file : '/images/img_default.svg';
  return <Image className="thumb" src={src} alt="" width={72} height={72} unoptimized />;
}

function BestCard({ post }) {
  return (
    <Link className="best-card" href={'/community/' + post.id}>
      <Image className="ribbon" alt="Best" src="/images/img_badge.png" width={102} height={30} unoptimized />
      <div className="summary">
        <h3>{post.title}</h3>
        <Thumbnail post={post} best />
      </div>
      <div className="meta">
        <span>{post.writer.nickname}</span>
        <Likes count={post.likeCount} small />
        <DateLabel value={post.createdAt} />
      </div>
    </Link>
  );
}

function ArticleRow({ post }) {
  return (
    <Link className="article-row" href={'/community/' + post.id}>
      <div className="summary">
        <h3>{post.title}</h3>
        <Thumbnail post={post} />
      </div>
      <div className="meta">
        <Author item={post} />
        <Likes count={post.likeCount} />
      </div>
    </Link>
  );
}

export default async function Community({ searchParams }) {
  const params = await searchParams;
  const keyword = typeof params.keyword === 'string' ? params.keyword.trim() : '';
  const orderBy = params.orderBy === 'like' ? 'like' : 'recent';
  const [best, posts] = await Promise.all([
    getArticles({ best: true }), getArticles({ keyword, orderBy }),
  ]);

  return (
    <>
      {best.length > 0 && (
        <section className="best">
          <h2>베스트 게시글</h2>
          <div className="cards">{best.map(post => <BestCard post={post} key={post.id} />)}</div>
        </section>
      )}
      <section>
        <div className="heading">
          <h1>게시글</h1>
          <Link className="button" href="/community/new">글쓰기</Link>
        </div>
        <BoardTools key={keyword} keyword={keyword} orderBy={orderBy} />
        {posts.map(post => <ArticleRow post={post} key={post.id} />)}
        {!posts.length && (
          <p className="empty" role="status">
            {keyword ? '검색 결과가 없어요. 다른 제목으로 검색해보세요.' : '아직 게시글이 없어요. 첫 글을 남겨보세요!'}
          </p>
        )}
      </section>
    </>
  );
}
