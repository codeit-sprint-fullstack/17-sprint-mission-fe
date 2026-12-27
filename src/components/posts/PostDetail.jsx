"use client";

import { getArticle, deleteArticle } from "@/lib/articleApi";
import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import MoreMenu from "../common/MoreMenu";

export default function PostDetail() {
  // 현재 페이지 URL에서 동적 경로 매개변수를 가져오는 Hook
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

  function handleEdit() {
    router.push(`/posts/${post.id}/edit`);
  }

  async function handleDelete() {
    await deleteArticle(post.id);
    router.push("/posts");
  }

  if (!post) {
    return <p>로딩 중</p>;
  }

  const date = new Date(post.createdAt);

  return (
    <section>
      <div>
        <h1>{post.title}</h1>
        <MoreMenu onEdit={handleEdit} onDelete={handleDelete} />
      </div>
      <div>
        <p>총명한 판다</p>
        <p>{date.toLocaleDateString("ko-KR")}</p>
        <p>❤️9999+</p>
      </div>
      <div>
        <span>{post.content}</span>
      </div>
    </section>
  );
}
