import BestPosts from "@/components/posts/BestPosts";
import PostList from "@/components/posts/PostList";
import SearchBar from "@/components/posts/SearchBar";
import SortDropdown from "@/components/posts/SortDropdown";
import Link from "next/link";
import "@/style/board.css";
import "@/style/post-list.css";

export default async function Post({ searchParams }) {
  const params = await searchParams;

  return (
    <div className="board-page">
      <BestPosts />
      <div className="post-board">
        <h1 className="board-heading">게시글</h1>
        <Link href={`/posts/new`} className="board-button">
          글쓰기
        </Link>
        <SearchBar />
        <SortDropdown />
        <PostList keyword={params.keyword} orderBy={params.orderBy} />
      </div>
    </div>
  );
}
