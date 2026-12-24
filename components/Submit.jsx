'use client';

import { useFormStatus } from 'react-dom';

export default function Submit({ children, disabled, className = '' }) {
  const { pending } = useFormStatus();
  return (
    <button className={'button ' + className} type="submit" disabled={disabled || pending}>
      {pending ? '처리 중' : children}
    </button>
  );
}
