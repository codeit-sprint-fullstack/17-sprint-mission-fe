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
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState(null);

  function refreshComments() {
    setRefreshKey((prev) => prev + 1);
  }

  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      setError(null);

      try {
        const data = await getArticleComments({ postId: params.id });
        setCommentData(data);
      } catch (error) {
        console.error("댓글 조회 실패", error);
        setError("댓글을 불러오지 못했습니다.");
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, [params.id, refreshKey]);

  async function handleLoadMore() {
    setIsLoadingMore(true);

    try {
      const data = await getArticleComments({
        postId: params.id,
        cursor: commentData.pagination.nextCursor,
      });

      setCommentData((prev) => ({
        pagination: data.pagination,
        comments: [...prev.comments, ...data.comments],
      }));
    } catch (error) {
      console.error("댓글 추가 조회 실패", error);
      alert("댓글을 불러오지 못했습니다.");
    } finally {
      setIsLoadingMore(false);
    }
  }

  if (isLoading) {
    return <p className="board-loading">로딩 중</p>;
  }

  if (error) {
    return <p className="board-loading">{error}</p>;
  }

  if (!commentData) {
    return <p className="board-loading">댓글 정보가 없습니다.</p>;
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
          disabled={isLoadingMore}
        >
          {isLoadingMore ? "로딩 중" : "더보기"}
        </button>
      )}
    </section>
  );
}
