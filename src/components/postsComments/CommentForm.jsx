"use client";

import { createArticleComment } from "@/lib/articleApi";
import { useState } from "react";

export default function CommentForm({ postId, onRefresh }) {
  const [content, setContent] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    await createArticleComment({ postId, content });

    setContent("");
    onRefresh();
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3>댓글 달기</h3>
      <textarea
        placeholder="댓글을 입력해주세요."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button type="submit" disabled={!content.trim()}>
        등록
      </button>
    </form>
  );
}
