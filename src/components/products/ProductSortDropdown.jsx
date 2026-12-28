'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import arrowDown from '@/assets/icons/ic_arrow_down.png'
import sortIcon from '@/assets/icons/ic_sort.png'
import './ProductSortDropdown.css'

function ProductSortDropdown() {
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setIsOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="product-sort" ref={ref}>
      <button
        type="button"
        className="product-sort-button"
        onClick={() => setIsOpen((v) => !v)}
      >
        <span>최신순</span>
        <Image className="product-sort-arrow" src={arrowDown} alt="" />
        <Image className="product-sort-icon" src={sortIcon} alt="" />
      </button>
      {isOpen && (
        <ul className="product-sort-list">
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

export default ProductSortDropdown
