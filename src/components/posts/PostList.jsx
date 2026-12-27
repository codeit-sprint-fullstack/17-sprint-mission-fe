import { getArticles } from "@/lib/articleApi";
import PostCard from "./PostCard";

export default async function PostList({ keyword, orderBy }) {
  const posts = await getArticles({ keyword, orderBy });
  
  const cards = posts.article.map((post) => {
    return <PostCard key={post.id} data={post} />;
  });

  return <section className="post-list">{cards}</section>;
}