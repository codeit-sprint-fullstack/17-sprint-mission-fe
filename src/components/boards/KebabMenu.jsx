'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import kebab from '@/assets/boards/kebab.svg'

function KebabMenu({ onEdit, onDelete }) {
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    // 메뉴 바깥을 누르면 닫음
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setIsOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelect = (action) => {
    setIsOpen(false)
    action()
  }

  return (
    <div className="kebab" ref={ref}>
      <button
        type="button"
        className="kebab-button"
        aria-label="메뉴"
        onClick={() => setIsOpen((v) => !v)}
      >
        <Image src={kebab} alt="" width={3} height={13} />
      </button>
      {isOpen && (
        <ul className="kebab-list">
          <li>
            <button type="button" onClick={() => handleSelect(onEdit)}>
              수정하기
            </button>
          </li>
          <li>
            <button type="button" onClick={() => handleSelect(onDelete)}>
              삭제하기
            </button>
          </li>
        </ul>
      )}
    </div>
  )
}

export default KebabMenu
