"use client";

import { createArticleComment } from "@/lib/articleApi";
import { useState } from "react";
import "@/style/comments.css";

export default function CommentForm({ postId, onRefresh }) {
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (isSubmitting || !content.trim()) return;

    setIsSubmitting(true);

    try {
      await createArticleComment({ postId, content });
      setContent("");
      onRefresh();
    } catch (error) {
      console.error(error);
      alert("댓글 등록에 실패했습니다. 다시 시도해 주세요.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="comment-form">
      <h3>댓글 달기</h3>
      <textarea
        className="board-input"
        placeholder="댓글을 입력해주세요."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        disabled={isSubmitting}
      />

      <button
        type="submit"
        className="board-button"
        disabled={!content.trim() || isSubmitting}
      >
        {isSubmitting ? "등록 중" : "등록"}
      </button>
    </form>
  );
}
