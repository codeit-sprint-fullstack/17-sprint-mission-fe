"use client";

import { getArticleComments } from "@/lib/articleApi";
import CommentCard from "./CommentCard";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function CommentList() {
  const params = useParams();
  const [commentData, setCommentData] = useState(null);

  useEffect(() => {
    async function loadData() {
      const data = await getArticleComments({ postId: params.id });
      setCommentData(data);
    }

    loadData();
  }, [params.id]);

  if (!commentData) {
    return <p>로딩 중</p>;
  }
  const comments = commentData.comments.map((comment) => {
    return <CommentCard key={comment.id} data={comment} />;
  });

  return <section>{comments}</section>;
}
