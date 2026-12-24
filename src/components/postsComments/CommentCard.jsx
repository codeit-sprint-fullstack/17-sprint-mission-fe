"use client";

import Image from "next/image";
import MoreMenu from "../common/MoreMenu";

export default function CommentCard({ data }) {
  const date = new Date(data.createdAt);
  return (
    <article>
      <div>
        <span>{data.content}</span>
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
