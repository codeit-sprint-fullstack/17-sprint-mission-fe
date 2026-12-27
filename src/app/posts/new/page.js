"use client";

import PostForm from "@/components/posts/PostForm";
import { createArticle } from "@/lib/articleApi";
import { useRouter } from "next/navigation";

export default function NewPost() {
  const router = useRouter();

  async function handleCreate(data) {
    const article = await createArticle(data);
    router.push(`/posts/${article.id}`);
  }

  return <PostForm onSubmit={handleCreate} />;
}
