"use client";

import { useState } from "react";

export default function PostForm() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  return (
    <section>
      <form>
        <h1>게시글 쓰기</h1>
        <button type="submit">등록</button>
        <label htmlFor="title">*제목</label>
        <input
          id="title"
          type="text"
          placeholder="제목을 입력해주세요"
          value={title}
        />
        <label htmlFor="content">*내용</label>
        <textarea
          id="content"
          placeholder="내용을 입력해주세요"
          value={content}
        />
      </form>
    </section>
  );
}
