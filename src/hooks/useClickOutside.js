import { useEffect } from 'react';

// ref 로 지정한 영역 바깥을 클릭하면 onOutsideClick 을 실행합니다. (드롭다운 메뉴 닫기용)
export default function useClickOutside(ref, onOutsideClick, enabled) {
  useEffect(() => {
    if (!enabled) return undefined;
    const handleClick = (event) => {
      if (ref.current && !ref.current.contains(event.target)) onOutsideClick();
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [ref, onOutsideClick, enabled]);
}
