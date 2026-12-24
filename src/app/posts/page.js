import BestPosts from "@/components/posts/BestPosts";
import PostList from "@/components/posts/PostList";
import SearchBar from "@/components/posts/SearchBar";
import SortDropdown from "@/components/posts/SortDropdown";

export default async function Post({ searchParams }) {
  const params = await searchParams;

  return (
    <>
      <BestPosts />
      <SearchBar />
      <SortDropdown />
      <PostList keyword={params.keyword} orderBy={params.orderBy} />
    </>
  );
}
