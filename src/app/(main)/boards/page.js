import Link from 'next/link'
import { getArticles } from '@/lib/articles'
import BestArticleCard from '@/components/boards/BestArticleCard'
import ArticleItem from '@/components/boards/ArticleItem'
import SearchInput from '@/components/boards/SearchInput'
import SortDropdown from '@/components/boards/SortDropdown'
import '@/components/boards/boards.css'

export default async function BoardsPage({ searchParams }) {
  const { keyword: rawKeyword } = await searchParams
  // keyword가 여러 번 들어오면 배열이라 첫 값만 사용
  const keyword = (Array.isArray(rawKeyword) ? rawKeyword[0] : rawKeyword) ?? ''
  const word = keyword.trim().toLowerCase()
  const [best, all] = await Promise.all([
    getArticles({ pageSize: 3 }),
    // 서버 keyword는 내용도 검색해서, 검색할 때는 넉넉히(서버 상한 100) 받아 제목으로 거름
    getArticles({ keyword, pageSize: word ? 100 : 10 }),
  ])
  const list = all.list
    .filter((a) => a.title.toLowerCase().includes(word))
    .slice(0, 10)

  return (
    <div className="boards-page">
      <section className="best-section">
        <h2 className="boards-title">베스트 게시글</h2>
        <ul className="best-list">
          {best.list.map((article) => (
            <BestArticleCard key={article.id} article={article} />
          ))}
        </ul>
      </section>

      <section>
        <div className="boards-head">
          <h2 className="boards-title">게시글</h2>
          <Link href="/boards/new" className="boards-write-button">
            글쓰기
          </Link>
        </div>
        <div className="boards-toolbar">
          <SearchInput defaultValue={keyword} />
          <SortDropdown />
        </div>
        <ul className="article-list">
          {list.map((article) => (
            <ArticleItem key={article.id} article={article} />
          ))}
        </ul>
      </section>
    </div>
  )
}
