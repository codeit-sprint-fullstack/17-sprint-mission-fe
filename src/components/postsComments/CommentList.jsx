"use client";

import { getArticleComments } from "@/lib/articleApi";
import CommentCard from "./CommentCard";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import CommentForm from "./CommentForm";
import "@/style/comments.css";

export default function CommentList() {
  const params = useParams();
  const [commentData, setCommentData] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  function refreshComments() {
    setRefreshKey((prev) => prev + 1);
  }

  useEffect(() => {
    async function loadData() {
      const data = await getArticleComments({ postId: params.id });
      setCommentData(data);
    }

    loadData();
  }, [params.id, refreshKey]);

  async function handleLoadMore() {
    const data = await getArticleComments({
      postId: params.id,
      cursor: commentData.pagination.nextCursor,
    });
    setCommentData((prev) => ({
      pagination: data.pagination,
      comments: [...prev.comments, ...data.comments],
    }));
  }

  if (!commentData) {
    return <p className="board-loading">로딩 중</p>;
  }
  const comments = commentData.comments.map((comment) => {
    return (
      <CommentCard
        key={comment.id}
        data={comment}
        onRefresh={refreshComments}
      />
    );
  });

  return (
    <section>
      <CommentForm postId={params.id} onRefresh={refreshComments} />

      {comments}

      {commentData.pagination.hasNext && (
        <button
          type="button"
          className="board-button comment-more"
          onClick={handleLoadMore}
        >
          더보기
        </button>
      )}
    </section>
  );
}
