"use client";

import { useState } from "react";
import "@/style/board.css";
import "@/style/post-form.css";

export default function PostForm({ initialData, onSubmit }) {
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [content, setContent] = useState(initialData?.content ?? "");

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit({ title, content });
  }

  return (
    <section className="board-page">
      <form onSubmit={handleSubmit} className="post-form">
        <h1 className="board-heading">게시글 쓰기</h1>
        <button
          type="submit"
          className="board-button"
          disabled={!(title.trim() && content.trim())}
        >
          등록
        </button>
        <label htmlFor="title">*제목</label>
        <input
          id="title"
          className="board-input"
          type="text"
          placeholder="제목을 입력해주세요"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <label htmlFor="content">*내용</label>
        <textarea
          id="content"
          className="board-input"
          placeholder="내용을 입력해주세요"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </form>
    </section>
  );
}
