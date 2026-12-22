import { Suspense } from 'react';
import LoginForm from '@/components/LoginForm';

export const metadata = {
  title: '로그인 | 판다마켓',
};

export default function Page() {
  return (
    <Suspense fallback={<main className="auth-page" />}>
      <LoginForm />
    </Suspense>
  );
}
