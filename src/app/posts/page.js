import BestPosts from "@/components/posts/BestPosts";
import PostList from "@/components/posts/PostList";
import SearchBar from "@/components/posts/SearchBar";
import SortDropdown from "@/components/posts/SortDropdown";
import Link from "next/link";

export default async function Post({ searchParams }) {
  const params = await searchParams;

  return (
    <>
      <BestPosts />
      <div>
        <h1>게시글</h1>
        <Link href={`/posts/new`}>글쓰기</Link>
        <SearchBar />
        <SortDropdown />
        <PostList keyword={params.keyword} orderBy={params.orderBy} />
      </div>
    </>
  );
}
