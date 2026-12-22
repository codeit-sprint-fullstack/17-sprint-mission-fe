import BoardsPage from '@/views/BoardsPage/BoardsPage';

export const metadata = { title: '자유게시판 | 판다마켓' };

// 검색어와 정렬은 주소(?keyword=맥북&orderBy=like)에 담아 서버에서 읽습니다.
export default async function Page({ searchParams }) {
  const { keyword = '', orderBy } = await searchParams;
  return <BoardsPage keyword={keyword} orderBy={orderBy === 'like' ? 'like' : 'recent'} />;
}
