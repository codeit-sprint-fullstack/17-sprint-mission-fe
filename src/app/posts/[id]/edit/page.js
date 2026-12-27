"use client";

import PostForm from "@/components/posts/PostForm";
import { getArticle, updateArticle } from "@/lib/articleApi";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function EditPage() {
  const params = useParams();
  const router = useRouter();
  const [post, setPost] = useState(null);

  useEffect(() => {
    async function loadData() {
      const data = await getArticle(params.id);
      setPost(data);
    }
    loadData();
  }, [params.id]);

  async function handleUpdate({ title, content }) {
    await updateArticle({ id: params.id, title, content });

    router.push(`/posts/${params.id}`);
  }

  if (!post) {
    return <p>로딩 중</p>;
  }

  return <PostForm initialData={post} onSubmit={handleUpdate} />;
}
