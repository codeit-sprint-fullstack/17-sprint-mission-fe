"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SortDropdown() {
  const [orderBy, setOrderBy] = useState("recent");
  const router = useRouter();

  function handleChange(e) {
    setOrderBy(e.target.value);
    const params = new URLSearchParams({ orderBy: e.target.value });
    router.push(`/posts?${params}`);
  }

  return (
    <select
      className="post-sort"
      value={orderBy}
      onChange={handleChange}
    >
      <option value="recent">최신순</option>
    </select>
  );
}
