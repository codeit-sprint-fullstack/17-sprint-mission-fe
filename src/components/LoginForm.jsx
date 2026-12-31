'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { signIn } from '@/lib/articles';
import { getAccessToken, saveAuth } from '@/lib/auth';
import { EyeIcon, EyeOffIcon } from './Icons';
import Modal from './Modal';

const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export default function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [failureMessage, setFailureMessage] = useState('');
  const [hasServerError, setHasServerError] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isValid, isSubmitting },
  } = useForm({
    mode: 'onChange',
    defaultValues: { email: '', password: '' },
  });

  // 이미 accessToken이 있으면 중고 마켓으로 이동한다.
  useEffect(() => {
    if (getAccessToken()) router.replace('/items');
  }, [router]);

  const signInMutation = useMutation({ mutationFn: signIn });

  const emailField = register('email', {
    required: '이메일을 확인해 주세요.',
    pattern: { value: EMAIL_PATTERN, message: '이메일을 확인해 주세요.' },
  });
  const passwordField = register('password', {
    required: '비밀번호를 확인해 주세요.',
    minLength: { value: 8, message: '비밀번호를 확인해 주세요.' },
  });

  // 서버 오류 표시 후 사용자가 다시 입력을 시작하면 오류를 지우고 유효성 검사를 다시 돌린다.
  const clearServerError = () => {
    if (!hasServerError) return;
    setHasServerError(false);
    clearErrors(['email', 'password']);
  };

  const onSubmit = handleSubmit(async (values) => {
    if (signInMutation.isPending) return;
    try {
      const data = await signInMutation.mutateAsync({
        email: values.email.trim(),
        password: values.password,
      });
      saveAuth({
        accessToken: data?.accessToken,
        refreshToken: data?.refreshToken,
        user: data?.user,
      });
      router.replace('/items');
    } catch (error) {
      // 로그인 실패: 이메일/비밀번호 input 아래 고정 문구를 표시하고, 실패 메시지는 모달로 안내한다.
      setHasServerError(true);
      setError('email', { type: 'server', message: '이메일을 확인해 주세요.' });
      setError('password', { type: 'server', message: '비밀번호를 확인해 주세요.' });
      setFailureMessage(error?.message || '로그인에 실패했어요. 이메일과 비밀번호를 확인해 주세요.');
    }
  });

  const submitting = isSubmitting || signInMutation.isPending;
  const canSubmit = isValid && !submitting;

  return (
    <main className="auth-page" aria-labelledby="login-title">
      <div className="auth-card">
        <Link href="/items" className="auth-logo" aria-label="판다마켓 홈">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/panda-logo.svg" alt="" />
          <span>판다마켓</span>
        </Link>
        <h1 className="visually-hidden" id="login-title">
          로그인
        </h1>

        <form className="auth-form" onSubmit={onSubmit} noValidate>
          <div className={`field${errors.email ? ' has-error' : ''}`} data-field="email">
            <label htmlFor="login-email">이메일</label>
            <input
              id="login-email"
              type="email"
              placeholder="이메일을 입력해 주세요"
              autoComplete="email"
              disabled={submitting}
              aria-invalid={errors.email ? 'true' : 'false'}
              aria-describedby="login-email-error"
              {...emailField}
              onChange={(event) => {
                clearServerError();
                emailField.onChange(event);
              }}
            />
            <p id="login-email-error" className="field-error" aria-live="polite">
              {errors.email?.message || ''}
            </p>
          </div>

          <div className={`field${errors.password ? ' has-error' : ''}`} data-field="password">
            <label htmlFor="login-password">비밀번호</label>
            <div className="password-field">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="비밀번호를 입력해 주세요"
                autoComplete="current-password"
                disabled={submitting}
                aria-invalid={errors.password ? 'true' : 'false'}
                aria-describedby="login-password-error"
                {...passwordField}
                onChange={(event) => {
                  clearServerError();
                  passwordField.onChange(event);
                }}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 표시'}
                aria-pressed={showPassword}
              >
                {showPassword ? <EyeIcon size={20} /> : <EyeOffIcon size={20} />}
              </button>
            </div>
            <p id="login-password-error" className="field-error" aria-live="polite">
              {errors.password?.message || ''}
            </p>
          </div>

          <button className="submit-button" type="submit" disabled={!canSubmit}>
            {submitting ? '로그인 중...' : '로그인'}
          </button>
        </form>

        <section className="social-login" aria-label="간편 로그인">
          <div className="social-login-inner">
            <span>간편 로그인하기</span>
            <div className="social-buttons" aria-label="간편 로그인 제공자">
              <a
                className="social-button"
                href="https://www.google.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Google"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/google-login.png" alt="" />
              </a>
              <a
                className="social-button"
                href="https://www.kakaocorp.com/page"
                target="_blank"
                rel="noreferrer"
                aria-label="카카오"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/kakao-login.png" alt="" />
              </a>
            </div>
          </div>
        </section>

        <p className="auth-switch">
          판다마켓이 처음이신가요? <Link href="/signup">회원 가입하기</Link>
        </p>
      </div>

      <Modal
        open={Boolean(failureMessage)}
        title="로그인 실패"
        onClose={() => setFailureMessage('')}
        footer={
          <button
            type="button"
            className="btn btn-primary modal-confirm"
            onClick={() => setFailureMessage('')}
          >
            확인
          </button>
        }
      >
        <p className="modal-message">{failureMessage}</p>
      </Modal>
    </main>
  );
}
