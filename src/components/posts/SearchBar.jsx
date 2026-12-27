"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchBar() {
  const [keyword, setKeyword] = useState("");
  const router = useRouter();

  function handleSubmit(e) {
    e.preventDefault();
    const params = new URLSearchParams({ keyword });
    router.push(`/posts?${params}`);
  }

  return (
    <form onSubmit={handleSubmit} className="post-search">
      <input
        type="text"
        value={keyword}
        placeholder="검색할 게시글을 입력해주세요."
        onChange={(e) => setKeyword(e.target.value)}
      />
      <button type="submit">검색</button>
    </form>
  );
}
