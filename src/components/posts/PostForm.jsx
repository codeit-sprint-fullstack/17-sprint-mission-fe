"use client";

import { useState } from "react";

export default function PostForm({ initialData, onSubmit }) {
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [content, setContent] = useState(initialData?.content ?? "");

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit({ title, content });
  }

  return (
    <section>
      <form onSubmit={handleSubmit}>
        <h1>게시글 쓰기</h1>
        <button type="submit" disabled={!(title.trim() && content.trim())}>
          등록
        </button>
        <label htmlFor="title">*제목</label>
        <input
          id="title"
          type="text"
          placeholder="제목을 입력해주세요"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <label htmlFor="content">*내용</label>
        <textarea
          id="content"
          placeholder="내용을 입력해주세요"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </form>
    </section>
  );
}
