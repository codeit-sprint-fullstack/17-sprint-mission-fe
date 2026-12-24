'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import arrowDown from '@/assets/boards/arrow-down.svg'
import sortIcon from '@/assets/boards/sort.png'

function SortDropdown() {
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    // 드롭다운 바깥을 누르면 닫음
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setIsOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="sort-dropdown" ref={ref}>
      <button
        type="button"
        className="sort-dropdown-button"
        onClick={() => setIsOpen((v) => !v)}
      >
        <span>최신순</span>
        <Image
          className="sort-dropdown-arrow"
          src={arrowDown}
          alt=""
          width={24}
          height={24}
        />
        <Image
          className="sort-dropdown-icon"
          src={sortIcon}
          alt=""
          width={24}
          height={24}
        />
      </button>
      {isOpen && (
        <ul className="sort-dropdown-list">
          <li>
            <button type="button" onClick={() => setIsOpen(false)}>
              최신순
            </button>
          </li>
        </ul>
      )}
    </div>
  )
}

export default SortDropdown
