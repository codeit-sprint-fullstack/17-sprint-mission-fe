'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import searchIcon from '@/assets/boards/search.svg'

function SearchInput({ defaultValue }) {
  const router = useRouter()

  const handleSubmit = (e) => {
    e.preventDefault()
    const keyword = new FormData(e.currentTarget).get('keyword').trim()
    router.push(
      keyword ? `/boards?keyword=${encodeURIComponent(keyword)}` : '/boards',
    )
  }

  return (
    <form className="board-search" onSubmit={handleSubmit}>
      <Image src={searchIcon} alt="" width={15} height={15} />
      <input
        type="search"
        name="keyword"
        defaultValue={defaultValue}
        placeholder="검색할 상품을 입력해주세요"
      />
    </form>
  )
}

export default SearchInput
