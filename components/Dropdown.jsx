'use client';

import { useEffect, useRef, useState } from 'react';

export default function Dropdown({ label, trigger, children }) {
  const box = useRef(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function close(event) {
      if (!box.current.contains(event.target)) setOpen(false);
    }
    document.addEventListener('pointerdown', close);
    document.addEventListener('focusin', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('focusin', close);
    };
  }, [open]);

  function escape(event) {
    if (event.key === 'Escape') {
      setOpen(false);
      box.current.firstElementChild.focus();
    }
  }

  return (
    <div ref={box} className="dropdown" onKeyDown={escape}>
      <button type="button" aria-label={label} aria-expanded={open} onClick={() => setOpen(!open)}>
        {trigger}
      </button>
      {open && <div className="options" onClick={() => setOpen(false)}>{children}</div>}
    </div>
  );
}
