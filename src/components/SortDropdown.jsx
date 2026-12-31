'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDownIcon, SortIcon } from './Icons';

export const SORT_OPTIONS = [
  { value: 'recent', label: '최신순' },
  { value: 'like', label: '좋아요순' },
];

export const PRODUCT_SORT_OPTIONS = [
  { value: 'recent', label: '최신순' },
  { value: 'favorite', label: '좋아요순' },
];

export default function SortDropdown({ value, onChange, options = SORT_OPTIONS, className }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const current = options.find((option) => option.value === value) || options[0];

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

  const handleSelect = (nextValue) => {
    setOpen(false);
    if (nextValue !== value) onChange(nextValue);
  };

  return (
    <div className={`sort-control${className ? ` ${className}` : ''}`} ref={containerRef}>
      <button
        type="button"
        className="sort-toggle"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`정렬 기준: ${current.label}`}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="sort-label">{current.label}</span>
        <ChevronDownIcon className="sort-chevron" size={18} />
        <SortIcon className="sort-icon" size={18} />
      </button>
      {open && (
        <ul className="sort-menu" role="listbox" aria-label="정렬 기준">
          {options.map((option) => (
            <li key={option.value} role="option" aria-selected={option.value === value}>
              <button
                type="button"
                className="sort-option"
                onClick={() => handleSelect(option.value)}
              >
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
