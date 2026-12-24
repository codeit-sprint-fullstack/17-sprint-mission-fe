"use client";
export default function PostForm() {
  return (
    <>
      <p>*제목</p>
      <input type="text" placeholder="제목을 입력해주세요" />
      <p>*내용</p>
      <textarea type="text" placeholder="내용을 입력해주세요" />
    </>
  );
}
