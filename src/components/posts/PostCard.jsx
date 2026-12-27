import Image from "next/image";
import Link from "next/link";

export default function PostCard({ data }) {
  const date = new Date(data.createdAt);
  return (
    <Link href={`/posts/${data.id}`}>
      <h3>{data.title}</h3>
      <Image
        src="/images/no_image.png"
        alt={data.title}
        width={400}
        height={400}
      />
      <span>총명한 판다</span>
      <span>{date.toLocaleDateString("ko-KR")}</span>
      <span>❤️9999+</span>
    </Link>
  );
}
