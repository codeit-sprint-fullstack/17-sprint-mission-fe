import Link from 'next/link'
import { getArticles } from '@/lib/articles'
import BestArticleCard from '@/components/boards/BestArticleCard'
import ArticleItem from '@/components/boards/ArticleItem'
import SearchInput from '@/components/boards/SearchInput'
import SortDropdown from '@/components/boards/SortDropdown'
import '@/components/boards/boards.css'

export default async function BoardsPage({ searchParams }) {
  const { keyword = '' } = await searchParams
  const [best, all] = await Promise.all([
    getArticles({ pageSize: 3 }),
    getArticles({ keyword }),
  ])

  // 서버 keyword는 내용도 검색하므로 제목 기준으로 다시 거름
  const word = keyword.trim().toLowerCase()
  const list = all.list.filter((a) => a.title.toLowerCase().includes(word))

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
