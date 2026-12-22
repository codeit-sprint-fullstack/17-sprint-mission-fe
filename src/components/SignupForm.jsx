'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { signUp } from '@/lib/articles';
import { saveAuth } from '@/lib/auth';

function getSafeNext(value) {
  if (typeof value === 'string' && value.startsWith('/') && !value.startsWith('//')) return value;
  return '/boards';
}

export default function SignupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = getSafeNext(searchParams.get('next'));

  const [email, setEmail] = useState('');
  const [nickname, setNickname] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const isActive =
    email.trim().length > 0 &&
    nickname.trim().length > 0 &&
    password.length > 0 &&
    passwordConfirmation.length > 0 &&
    !submitting;

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!isActive) return;
    if (password.length < 8) {
      setError('비밀번호는 8자 이상이어야 해요.');
      return;
    }
    if (password !== passwordConfirmation) {
      setError('비밀번호가 일치하지 않아요.');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      const data = await signUp({
        email: email.trim(),
        nickname: nickname.trim(),
        password,
        passwordConfirmation,
      });
      if (data?.accessToken) {
        saveAuth({
          accessToken: data.accessToken,
          refreshToken: data.refreshToken,
          user: data.user,
        });
        router.replace(nextPath);
      } else {
        router.replace('/login');
      }
    } catch (err) {
      setError(err?.message || '회원가입에 실패했어요. 입력한 내용을 확인해주세요.');
    } finally {
      setSubmitting(false);
    }
  };

  const loginHref = nextPath !== '/boards'
    ? `/login?next=${encodeURIComponent(nextPath)}`
    : '/login';

  return (
    <main className="auth-page">
      <Link href="/boards" className="auth-brand" aria-label="판다마켓 홈">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo.svg" alt="" width="56" height="56" />
        <span>판다마켓</span>
      </Link>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label className="form-label" htmlFor="signup-email">
            이메일
          </label>
          <input
            id="signup-email"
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
          <label className="form-label" htmlFor="signup-nickname">
            닉네임
          </label>
          <input
            id="signup-nickname"
            type="text"
            className="form-input"
            placeholder="닉네임을 입력해주세요"
            value={nickname}
            onChange={(event) => setNickname(event.target.value)}
            maxLength={20}
            autoComplete="nickname"
            disabled={submitting}
          />
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="signup-password">
            비밀번호
          </label>
          <input
            id="signup-password"
            type="password"
            className="form-input"
            placeholder="비밀번호를 입력해주세요"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="new-password"
            disabled={submitting}
          />
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="signup-password-confirmation">
            비밀번호 확인
          </label>
          <input
            id="signup-password-confirmation"
            type="password"
            className="form-input"
            placeholder="비밀번호를 다시 한 번 입력해주세요"
            value={passwordConfirmation}
            onChange={(event) => setPasswordConfirmation(event.target.value)}
            autoComplete="new-password"
            disabled={submitting}
          />
        </div>

        {error && (
          <p className="form-error error-message" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="btn btn-primary auth-submit" disabled={!isActive}>
          {submitting ? '가입 중...' : '회원가입'}
        </button>

        <p className="auth-switch">
          이미 회원이신가요?{' '}
          <Link href={loginHref} className="inline-link">
            로그인
          </Link>
        </p>
      </form>
    </main>
  );
}
