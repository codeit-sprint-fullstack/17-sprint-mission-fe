import { useState } from "react";
import Link from "next/link";
import { deleteArticle } from "@/lib/articleApi";
import { useRouter } from "next/navigation";

export default function MoreMenu({ id }) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  async function handleDelete() {
    await deleteArticle(id);
    router.push("/posts");
  }

  return (
    <>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>
        ⋮
      </button>

      {isOpen && (
        <div>
          <Link href={`/posts/${id}/edit`}>수정하기</Link>
          <button type="button" onClick={handleDelete}>
            삭제하기
          </button>
        </div>
      )}
    </>
  );
}
