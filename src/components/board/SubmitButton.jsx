'use client';

import { useFormStatus } from 'react-dom';

// 폼 안에서 쓰는 제출 버튼. 서버 액션이 처리되는 동안(pending)에는 다시 못 누르게 막습니다.
export default function SubmitButton({ className, disabled, children }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={className} disabled={disabled || pending}>
      {children}
    </button>
  );
}
