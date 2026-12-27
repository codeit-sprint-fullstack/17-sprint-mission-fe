import { getArticles } from "@/lib/articleApi";
import PostCard from "./PostCard";

export default async function BestPosts() {
  const posts = await getArticles({ page: 1, pageSize: 3, orderBy: "recent" });
  const best = posts.article.map((post) => {
    return <PostCard key={post.id} data={post} />;
  });

  return (
    <section className="best-posts">
      <h2 className="board-heading">베스트 게시글</h2>
      <div className="best-posts-grid">{best}</div>
    </section>
  );
}
