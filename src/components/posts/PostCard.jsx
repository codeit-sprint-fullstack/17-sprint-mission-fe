import Image from "next/image";
import Link from "next/link";

export default function PostCard({ data }) {
  const date = new Date(data.createdAt);
  return (
    <Link href={`/posts/${data.id}`} className="post-card">
      <h3 className="post-card-title">{data.title}</h3>
      <Image
        className="post-card-image"
        src="/images/no_image.png"
        alt={data.title}
        width={400}
        height={400}
      />
      <span className="post-card-author">총명한 판다</span>
      <span className="post-card-date">
        {date.toLocaleDateString("ko-KR")}
      </span>
      <span className="post-card-like">9999+</span>
    </Link>
  );
}
