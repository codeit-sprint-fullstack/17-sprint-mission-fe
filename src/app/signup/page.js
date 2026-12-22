import { Suspense } from 'react';
import SignupForm from '@/components/SignupForm';

export const metadata = {
  title: '회원가입 | 판다마켓',
};

export default function Page() {
  return (
    <Suspense fallback={<main className="auth-page" />}>
      <SignupForm />
    </Suspense>
  );
}
