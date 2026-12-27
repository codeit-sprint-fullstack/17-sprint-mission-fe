import { useState } from "react";

export default function MoreMenu({ onEdit, onDelete }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>
        ⋮
      </button>

      {isOpen && (
        <div>
          <button type="button" onClick={onEdit}>
            수정하기
          </button>
          <button type="button" onClick={onDelete}>
            삭제하기
          </button>
        </div>
      )}
    </>
  );
}
