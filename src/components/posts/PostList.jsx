import { getArticles } from "@/lib/articleApi";
import PostCard from "./PostCard";

export default async function PostList({ keyword, orderBy }) {
  let posts;

  try {
    posts = await getArticles({ keyword, orderBy });
  } catch (error) {
    console.error(error);
    return <p>게시글을 불러오지 못했습니다.</p>;
  }

  const cards = posts.article.map((post) => {
    return <PostCard key={post.id} data={post} />;
  });

  return <section className="post-list">{cards}</section>;
}
