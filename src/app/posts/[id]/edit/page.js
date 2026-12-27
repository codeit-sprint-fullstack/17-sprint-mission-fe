"use client";

import PostForm from "@/components/posts/PostForm";
import { getArticle, updateArticle } from "@/lib/articleApi";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import "@/style/board.css";

export default function EditPage() {
  const params = useParams();
  const router = useRouter();
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      setError(null);

      try {
        const data = await getArticle(params.id);
        setPost(data);
      } catch (error) {
        console.error(error);
        setError("게시글을 불러오지 못했습니다.");
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, [params.id]);

  async function handleUpdate({ title, content }) {
    await updateArticle({ id: params.id, title, content });
    router.push(`/posts/${params.id}`);
  }

  if (isLoading) {
    return <p className="board-loading">로딩 중</p>;
  }

  if (error) {
    return <p className="board-loading">{error}</p>;
  }

  if (!post) {
    return <p className="board-loading">게시글이 없습니다.</p>;
  }

  return <PostForm initialData={post} onSubmit={handleUpdate} />;
}
