'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { signUp } from '@/lib/articles';
import { getAccessToken, saveAuth } from '@/lib/auth';
import { EyeIcon, EyeOffIcon } from './Icons';
import Modal from './Modal';

const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const PASSWORD_PATTERN = /^([a-z]|[A-Z]|[0-9]|[!@#$%^&*])+$/;

export default function SignupForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirmation, setShowPasswordConfirmation] = useState(false);
  const [failureMessage, setFailureMessage] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
  } = useForm({
    mode: 'onChange',
    defaultValues: { email: '', nickname: '', password: '', passwordConfirmation: '' },
  });

  // 이미 accessToken이 있으면 중고 마켓으로 이동한다.
  useEffect(() => {
    if (getAccessToken()) router.replace('/items');
  }, [router]);

  const signUpMutation = useMutation({ mutationFn: signUp });

  const onSubmit = handleSubmit(async (values) => {
    if (signUpMutation.isPending) return;
    try {
      const data = await signUpMutation.mutateAsync({
        email: values.email.trim(),
        nickname: values.nickname.trim(),
        password: values.password,
        passwordConfirmation: values.passwordConfirmation,
      });
      saveAuth({
        accessToken: data?.accessToken,
        refreshToken: data?.refreshToken,
        user: data?.user,
      });
      router.replace('/items');
    } catch (error) {
      setFailureMessage(error?.message || '회원가입에 실패했어요. 입력한 내용을 확인해 주세요.');
    }
  });

  const submitting = isSubmitting || signUpMutation.isPending;
  const canSubmit = isValid && !submitting;

  return (
    <main className="auth-page signup-page" aria-labelledby="signup-title">
      <div className="auth-card">
        <Link href="/items" className="auth-logo" aria-label="판다마켓 홈">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/panda-logo.svg" alt="" />
          <span>판다마켓</span>
        </Link>
        <h1 className="visually-hidden" id="signup-title">
          회원가입
        </h1>

        <form className="auth-form" onSubmit={onSubmit} noValidate>
          <div className={`field${errors.email ? ' has-error' : ''}`} data-field="email">
            <label htmlFor="signup-email">이메일</label>
            <input
              id="signup-email"
              type="email"
              placeholder="이메일을 입력해 주세요"
              autoComplete="email"
              disabled={submitting}
              aria-invalid={errors.email ? 'true' : 'false'}
              aria-describedby="signup-email-error"
              {...register('email', {
                required: '이메일을 입력해주세요.',
                pattern: { value: EMAIL_PATTERN, message: '잘못된 이메일 형식입니다.' },
              })}
            />
            <p id="signup-email-error" className="field-error" aria-live="polite">
              {errors.email?.message || ''}
            </p>
          </div>

          <div className={`field${errors.nickname ? ' has-error' : ''}`} data-field="nickname">
            <label htmlFor="signup-nickname">닉네임</label>
            <input
              id="signup-nickname"
              type="text"
              placeholder="닉네임을 입력해 주세요"
              autoComplete="nickname"
              maxLength={20}
              disabled={submitting}
              aria-invalid={errors.nickname ? 'true' : 'false'}
              aria-describedby="signup-nickname-error"
              {...register('nickname', {
                required: '닉네임을 입력해 주세요.',
                validate: (value) => value.trim().length > 0 || '닉네임을 입력해 주세요.',
                maxLength: { value: 20, message: '닉네임은 20자 이하로 입력해주세요.' },
              })}
            />
            <p id="signup-nickname-error" className="field-error" aria-live="polite">
              {errors.nickname?.message || ''}
            </p>
          </div>

          <div className={`field${errors.password ? ' has-error' : ''}`} data-field="password">
            <label htmlFor="signup-password">비밀번호</label>
            <div className="password-field">
              <input
                id="signup-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="비밀번호를 입력해 주세요"
                autoComplete="new-password"
                disabled={submitting}
                aria-invalid={errors.password ? 'true' : 'false'}
                aria-describedby="signup-password-error"
                {...register('password', {
                  required: '비밀번호를 입력해주세요.',
                  minLength: { value: 8, message: '비밀번호를 8자 이상 입력해주세요.' },
                  pattern: {
                    value: PASSWORD_PATTERN,
                    message: '비밀번호는 영문, 숫자, 특수문자(!@#$%^&*)만 사용할 수 있어요.',
                  },
                })}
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
            <p id="signup-password-error" className="field-error" aria-live="polite">
              {errors.password?.message || ''}
            </p>
          </div>

          <div
            className={`field${errors.passwordConfirmation ? ' has-error' : ''}`}
            data-field="passwordConfirm"
          >
            <label htmlFor="signup-password-confirmation">비밀번호 확인</label>
            <div className="password-field">
              <input
                id="signup-password-confirmation"
                type={showPasswordConfirmation ? 'text' : 'password'}
                placeholder="비밀번호를 다시 한 번 입력해 주세요"
                autoComplete="new-password"
                disabled={submitting}
                aria-invalid={errors.passwordConfirmation ? 'true' : 'false'}
                aria-describedby="signup-password-confirmation-error"
                {...register('passwordConfirmation', {
                  deps: ['password'],
                  required: '비밀번호를 다시 한 번 입력해 주세요.',
                  validate: (value, formValues) =>
                    value === formValues.password || '비밀번호가 일치하지 않아요.',
                })}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPasswordConfirmation((prev) => !prev)}
                aria-label={showPasswordConfirmation ? '비밀번호 숨기기' : '비밀번호 표시'}
                aria-pressed={showPasswordConfirmation}
              >
                {showPasswordConfirmation ? <EyeIcon size={20} /> : <EyeOffIcon size={20} />}
              </button>
            </div>
            <p id="signup-password-confirmation-error" className="field-error" aria-live="polite">
              {errors.passwordConfirmation?.message || ''}
            </p>
          </div>

          <button className="submit-button" type="submit" disabled={!canSubmit}>
            {submitting ? '가입 중...' : '회원가입'}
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
          이미 회원이신가요? <Link href="/signin">로그인</Link>
        </p>
      </div>

      <Modal
        open={Boolean(failureMessage)}
        title="회원가입 실패"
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
