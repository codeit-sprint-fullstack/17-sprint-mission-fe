import { useState } from "react";

export default function MoreMenu() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>
        ⋮
      </button>

      {isOpen && (
        <div>
          <button>수정하기</button>
          <button>삭제하기</button>
        </div>
      )}
    </>
  );
}
