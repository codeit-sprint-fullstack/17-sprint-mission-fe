'use client';

import { useMemo, useState } from 'react';

export default function ArticleForm({
  mode = 'create',
  heading,
  notice = null,
  initialValues = { title: '', content: '' },
  onSubmit,
  submitting = false,
  error = '',
}) {
  const [title, setTitle] = useState(initialValues.title || '');
  const [content, setContent] = useState(initialValues.content || '');
  const [touched, setTouched] = useState(false);

  const isActive = useMemo(
    () => title.trim().length > 0 && content.trim().length > 0,
    [title, content],
  );
  const pageHeading = heading || (mode === 'edit' ? '게시글 수정' : '게시글 쓰기');
  const submitLabel = mode === 'edit' ? '수정' : '등록';

  const handleSubmit = (event) => {
    event.preventDefault();
    setTouched(true);
    if (!isActive || submitting) return;
    onSubmit({ title: title.trim(), content: content.trim() });
  };

  return (
    <form className="article-form" onSubmit={handleSubmit} noValidate>
      <div className="form-page-header">
        <h1 className="form-page-title">{pageHeading}</h1>
        <button type="submit" className="btn btn-primary form-submit" disabled={!isActive || submitting}>
          {submitting ? '처리 중...' : submitLabel}
        </button>
      </div>

      {notice}

      <div className="form-field">
        <label className="form-label" htmlFor="article-title">
          *제목
        </label>
        <input
          id="article-title"
          name="title"
          type="text"
          className="form-input form-title-input"
          placeholder="제목을 입력해주세요"
          value={title}
          maxLength={50}
          onChange={(event) => setTitle(event.target.value)}
          disabled={submitting}
          autoComplete="off"
        />
      </div>

      <div className="form-field">
        <label className="form-label" htmlFor="article-content">
          *내용
        </label>
        <textarea
          id="article-content"
          name="content"
          className="form-input form-content-input"
          placeholder="내용을 입력해주세요"
          value={content}
          rows={8}
          onChange={(event) => setContent(event.target.value)}
          disabled={submitting}
        />
      </div>

      {error && (
        <p className="form-error error-message" role="alert">
          {error}
        </p>
      )}
      {touched && !isActive && !error && (
        <p className="form-error error-message" role="alert">
          제목과 내용을 모두 입력해주세요.
        </p>
      )}
    </form>
  );
}
