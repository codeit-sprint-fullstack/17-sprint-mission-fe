'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { KebabIcon } from './Icons';

export default function KebabMenu({ label = '더보기 메뉴', items = [], size = 20 }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const handlePointerDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  if (!items.length) return null;

  return (
    <div className="kebab-menu" ref={containerRef}>
      <button
        type="button"
        className="kebab-toggle"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <KebabIcon size={size} />
      </button>
      {open && (
        <ul className="kebab-dropdown" role="menu" aria-label={label}>
          {items.map((item) => (
            <li key={item.key || item.label} role="none">
              {item.href ? (
                <Link
                  href={item.href}
                  role="menuitem"
                  className={`kebab-item${item.danger ? ' danger' : ''}`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ) : (
                <button
                  type="button"
                  role="menuitem"
                  className={`kebab-item${item.danger ? ' danger' : ''}`}
                  disabled={item.disabled}
                  onClick={() => {
                    setOpen(false);
                    if (item.onClick) item.onClick();
                  }}
                >
                  {item.label}
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
