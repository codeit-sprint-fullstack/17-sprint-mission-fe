import { useState } from "react";
import Link from "next/link";

export default function MoreMenu({ id }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>
        ⋮
      </button>

      {isOpen && (
        <div>
          <Link href={`/posts/${id}/edit`}>수정하기</Link>
          <button type="button">삭제하기</button>
        </div>
      )}
    </>
  );
}
