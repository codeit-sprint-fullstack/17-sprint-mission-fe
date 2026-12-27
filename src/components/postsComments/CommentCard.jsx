"use client";

import Image from "next/image";
import MoreMenu from "../common/MoreMenu";
import { deleteArticleComment, updateArticleComment } from "@/lib/articleApi";
import { useState } from "react";

export default function CommentCard({ data, onRefresh }) {
  const date = new Date(data.createdAt);
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(data.content);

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
    <article>
      <div>
        {isEditing ? (
          <>
            {/* 수정 중일 때 */}
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
            <button
              type="button"
              onClick={handleUpdate}
              disabled={!content.trim()}
            >
              수정 완료
            </button>
            <button type="button" onClick={() => setIsEditing(false)}>
              취소
            </button>
          </>
        ) : (
          // 수정 중이 아닐 때
          <>
            <span>{data.content}</span>
            <button
              type="button"
              onClick={() => {
                setContent(data.content);
                setIsEditing(true);
              }}
            >
              수정하기
            </button>
          </>
        )}
        <MoreMenu />
      </div>
      <div>
        <Image
          src="/images/ic_profile.svg"
          alt={"댓글 작성자 프로필 사진"}
          width={50}
          height={50}
        />
        <p>똑똑한 판다</p>
        <p>{date.toLocaleDateString("ko-KR")}</p>
      </div>
    </article>
  );
}
