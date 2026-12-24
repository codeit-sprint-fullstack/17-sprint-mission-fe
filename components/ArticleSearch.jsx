import Form from 'next/form';

// 제출하면 /articles?orderBy=정렬&keyword=입력값 으로 이동한다.
export default function ArticleSearch({ keyword, orderBy }) {
  return (
    <Form action="/articles" className="relative flex-1">
      <svg
        className="pointer-events-none absolute top-1/2 left-4 size-6 -translate-y-1/2 text-gray-400"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      {/* 화면에는 안 보이지만, 검색해도 지금 고른 정렬이 유지되게 같이 보낸다. */}
      <input type="hidden" name="orderBy" value={orderBy} />
      <input
        type="search"
        name="keyword"
        defaultValue={keyword}
        placeholder="검색할 내용을 입력해주세요"
        aria-label="게시글 검색"
        className="h-10.5 w-full rounded-xl bg-gray-100 pr-4 pl-12 text-base text-gray-800 placeholder:text-gray-400 focus:outline-2 focus:outline-[#3692ff]"
      />
    </Form>
  );
}
