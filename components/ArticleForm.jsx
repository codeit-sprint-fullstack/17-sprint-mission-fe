'use client';

import { useState, useTransition } from 'react';

// 등록(Step 5)과 수정(Step 7)이 같이 쓰는 폼.
// action: 입력값을 받아 서버에서 처리하는 Server Action (등록이면 createArticle)
export default function ArticleForm({
  heading,
  action,
  submitLabel = '등록',
  initialValues = { title: '', content: '' },
}) {
  const [values, setValues] = useState(initialValues);
  const [error, setError] = useState('');
  const [isPending, startTransition] = useTransition();

  // 공백만 입력한 경우는 입력하지 않은 것으로 본다.
  const isValid = values.title.trim() !== '' && values.content.trim() !== '';

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!isValid || isPending) return;

    setError('');
    startTransition(async () => {
      // 성공하면 서버가 상세 페이지로 이동시키고, 실패하면 { error }가 돌아온다.
      const result = await action(values);
      if (result?.error) setError(result.error);
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-800 md:text-xl">{heading}</h2>
        <button
          type="submit"
          disabled={!isValid || isPending}
          className="rounded-lg bg-[#3692ff] px-6 py-2 font-semibold text-white hover:bg-[#1967d6] disabled:cursor-not-allowed disabled:bg-gray-400"
        >
          {isPending ? `${submitLabel} 중...` : submitLabel}
        </button>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-500">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-3">
        <label htmlFor="title" className="text-base font-bold text-gray-800 md:text-lg">
          *제목
        </label>
        <input
          id="title"
          name="title"
          value={values.title}
          onChange={handleChange}
          placeholder="제목을 입력해주세요"
          className="rounded-xl bg-gray-100 px-4 py-3 text-base md:px-6 md:py-4 text-gray-800 placeholder:text-gray-400 focus:outline-2 focus:outline-[#3692ff]"
        />
      </div>

      <div className="flex flex-col gap-3">
        <label htmlFor="content" className="text-base font-bold text-gray-800 md:text-lg">
          *내용
        </label>
        <textarea
          id="content"
          name="content"
          value={values.content}
          onChange={handleChange}
          placeholder="내용을 입력해주세요"
          className="h-50 resize-none rounded-xl bg-gray-100 px-4 py-3 text-base md:h-70 md:px-6 md:py-4 text-gray-800 placeholder:text-gray-400 focus:outline-2 focus:outline-[#3692ff]"
        />
      </div>
    </form>
  );
}
