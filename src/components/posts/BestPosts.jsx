import { getArticles } from "@/lib/articleApi";
import PostCard from "./PostCard";

export default async function BestPosts() {
  let posts;

  try {
    posts = await getArticles({
      page: 1,
      pageSize: 3,
      orderBy: "recent",
    });
  } catch (error) {
    console.error(error);
    return <p>베스트 게시글을 불러오지 못했습니다.</p>;
  }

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
