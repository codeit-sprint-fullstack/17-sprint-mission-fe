import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProducts } from '@/lib/api';

export const metadata = { title: '중고마켓 | 판다마켓' };

export default async function Market({ searchParams }) {
  const query = await searchParams;
  const keyword = typeof query.keyword === 'string' ? query.keyword.trim().slice(0, 100) : '';
  const page = Math.max(1, Math.min(1000000, parseInt(query.page, 10) || 1));
  const limit = 12;
  const { list, totalCount } = await getProducts({ offset: (page - 1) * limit, limit, keyword });
  const lastPage = Math.max(1, Math.ceil(totalCount / limit));
  if (page > lastPage) notFound();
  const link = number => '/items?' + new URLSearchParams({ keyword, page: number });

  return <main className="shell">
    <div className="heading">
      <h1>판매 중인 상품</h1>
      <Link href="/items/new" className="button">상품 등록하기</Link>
    </div>
    <form className="filters" action="/items">
      <input type="search" name="keyword" aria-label="상품 검색"
        placeholder="검색할 상품을 입력해주세요" defaultValue={keyword} maxLength={100} />
      <button className="button">검색</button>
    </form>
    {list.length ? <ul className="market-grid">{list.map(product => <li key={product.id}>
      <Image src="/images/laptop.svg" width={160} height={120} alt="" />
      <h2>{product.name}</h2>
      <p>{Number(product.price).toLocaleString('ko-KR')}원</p>
    </li>)}</ul> : <p className="empty">표시할 상품이 없습니다.</p>}
    {lastPage > 1 && <nav className="pagination" aria-label="상품 페이지">
      {page > 1 && <Link href={link(page - 1)}>이전</Link>}
      <span>{page} / {lastPage}</span>
      {page < lastPage && <Link href={link(page + 1)}>다음</Link>}
    </nav>}
  </main>;
}