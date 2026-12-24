import { getArticles } from "@/lib/articleApi";
import PostCard from "./PostCard";

export default async function BestPosts() {
  const posts = await getArticles({ page: 1, pageSize: 3, orderBy: "recent" });
  const best = posts.article.map((post) => {
    return <PostCard key={post.id} data={post} />;
  });

  return <section>{best}</section>;
}
