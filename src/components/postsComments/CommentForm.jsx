"use client";

import { createArticleComment } from "@/lib/articleApi";
import { useState } from "react";
import "@/style/comments.css";

export default function CommentForm({ postId, onRefresh }) {
  const [content, setContent] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    await createArticleComment({ postId, content });

    setContent("");
    onRefresh();
  }

  return (
    <form onSubmit={handleSubmit} className="comment-form">
      <h3>댓글 달기</h3>
      <textarea
        className="board-input"
        placeholder="댓글을 입력해주세요."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button
        type="submit"
        className="board-button"
        disabled={!content.trim()}
      >
        등록
      </button>
    </form>
  );
}
