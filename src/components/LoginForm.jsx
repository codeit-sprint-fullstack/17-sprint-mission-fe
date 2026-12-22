'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { signIn } from '@/lib/articles';
import { saveAuth } from '@/lib/auth';

function getSafeNext(value) {
  if (typeof value === 'string' && value.startsWith('/') && !value.startsWith('//')) return value;
  return '/boards';
}

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = getSafeNext(searchParams.get('next'));

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const isActive = email.trim().length > 0 && password.trim().length > 0 && !submitting;

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!isActive) return;
    setSubmitting(true);
    setError('');
    try {
      const data = await signIn({ email: email.trim(), password });
      saveAuth({
        accessToken: data?.accessToken,
        refreshToken: data?.refreshToken,
        user: data?.user,
      });
      router.replace(nextPath);
    } catch (err) {
      setError(err?.message || '로그인에 실패했어요. 이메일과 비밀번호를 확인해주세요.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <Link href="/boards" className="auth-brand" aria-label="판다마켓 홈">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo.svg" alt="" width="56" height="56" />
        <span>판다마켓</span>
      </Link>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label className="form-label" htmlFor="login-email">
            이메일
          </label>
          <input
            id="login-email"
            type="email"
            className="form-input"
            placeholder="이메일을 입력해주세요"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            disabled={submitting}
          />
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="login-password">
            비밀번호
          </label>
          <input
            id="login-password"
            type="password"
            className="form-input"
            placeholder="비밀번호를 입력해주세요"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            disabled={submitting}
          />
        </div>

        {error && (
          <p className="form-error error-message" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="btn btn-primary auth-submit" disabled={!isActive}>
          {submitting ? '로그인 중...' : '로그인'}
        </button>

        <p className="auth-switch">
          판다마켓이 처음이신가요?{' '}
          <Link
            href={nextPath !== '/boards' ? `/signup?next=${encodeURIComponent(nextPath)}` : '/signup'}
            className="inline-link"
          >
            회원가입
          </Link>
        </p>
      </form>
    </main>
  );
}
