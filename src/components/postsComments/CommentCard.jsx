"use client";

import Image from "next/image";
import MoreMenu from "../common/MoreMenu";
import { deleteArticleComment, updateArticleComment } from "@/lib/articleApi";
import { useState } from "react";
import "@/style/comments.css";

export default function CommentCard({ data, onRefresh }) {
  const date = new Date(data.createdAt);
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(data.content);

  function handleEdit() {
    setContent(data.content);
    setIsEditing(true);
  }

  async function handleDelete() {
    await deleteArticleComment(data.id);
    onRefresh();
  }

  async function handleUpdate() {
    await updateArticleComment({ id: data.id, content });
    setIsEditing(false);
    onRefresh();
  }

  return (
    <article className="comment-card">
      <div className="comment-body">
        {isEditing ? (
          <>
            {/* 수정 중일 때 */}
            <textarea
              className="board-input"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
            <button
              type="button"
              className="board-button"
              onClick={handleUpdate}
              disabled={!content.trim()}
            >
              수정 완료
            </button>
            <button
              type="button"
              className="comment-cancel"
              onClick={() => setIsEditing(false)}
            >
              취소
            </button>
          </>
        ) : (
          // 수정 중이 아닐 때
          <>
            <span className="comment-content">{data.content}</span>
          </>
        )}
        <MoreMenu onEdit={handleEdit} onDelete={handleDelete} />
      </div>
      <div className="comment-author">
        <Image
          src="/images/ic_profile.svg"
          alt={"댓글 작성자 프로필 사진"}
          width={50}
          height={50}
        />
        <p className="comment-author-name">똑똑한 판다</p>
        <p className="comment-date">{date.toLocaleDateString("ko-KR")}</p>
      </div>
    </article>
  );
}
