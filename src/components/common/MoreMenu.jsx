import { useState } from "react";
import "@/style/more-menu.css";

export default function MoreMenu({ onEdit, onDelete }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="more-menu">
      <button
        type="button"
        className="more-menu-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        ⋮
      </button>

      {isOpen && (
        <div className="more-menu-list">
          <button type="button" onClick={onEdit}>
            수정하기
          </button>
          <button type="button" onClick={onDelete}>
            삭제하기
          </button>
        </div>
      )}
    </div>
  );
}
