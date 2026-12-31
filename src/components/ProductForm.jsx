'use client';

import { useMemo, useRef, useState } from 'react';
import { useUploadImage } from '@/hooks/useProducts';
import { DEFAULT_PRODUCT_IMAGE, formatPrice } from '@/lib/format';
import ImageWithFallback from './ImageWithFallback';
import { CloseIcon, PlusIcon } from './Icons';

const MAX_IMAGE_COUNT = 5;
const MAX_TAG_COUNT = 5;
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

export default function ProductForm({
  mode = 'create',
  heading,
  notice = null,
  initialValues = { name: '', description: '', price: '', tags: [], images: [] },
  onSubmit,
  submitting = false,
  error = '',
}) {
  const [images, setImages] = useState(initialValues.images || []);
  const [name, setName] = useState(initialValues.name || '');
  const [description, setDescription] = useState(initialValues.description || '');
  const [price, setPrice] = useState(
    initialValues.price !== undefined && initialValues.price !== null && initialValues.price !== ''
      ? String(initialValues.price)
      : '',
  );
  const [tags, setTags] = useState(initialValues.tags || []);
  const [tagInput, setTagInput] = useState('');
  const [touched, setTouched] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [tagError, setTagError] = useState('');
  const fileInputRef = useRef(null);
  const uploadMutation = useUploadImage();

  const priceNumber = price === '' ? NaN : Number(price);
  const isActive = useMemo(
    () =>
      images.length > 0 &&
      name.trim().length > 0 &&
      description.trim().length > 0 &&
      Number.isFinite(priceNumber) &&
      priceNumber >= 0 &&
      tags.length > 0,
    [images.length, name, description, priceNumber, tags.length],
  );

  const pageHeading = heading || (mode === 'edit' ? '상품 수정' : '상품 등록하기');
  const submitLabel = mode === 'edit' ? '수정' : '등록';

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (images.length >= MAX_IMAGE_COUNT) {
      setUploadError(`상품 이미지는 최대 ${MAX_IMAGE_COUNT}장까지 등록할 수 있어요.`);
      return;
    }
    if (!file.type.startsWith('image/')) {
      setUploadError('이미지 파일만 업로드할 수 있어요.');
      return;
    }
    if (file.size > MAX_IMAGE_SIZE) {
      setUploadError('이미지는 5MB 이하만 업로드할 수 있어요.');
      return;
    }
    setUploadError('');
    try {
      const data = await uploadMutation.mutateAsync(file);
      const url = typeof data?.url === 'string' ? data.url : '';
      if (!url) {
        setUploadError('이미지 업로드에 실패했어요. 다시 시도해주세요.');
        return;
      }
      setImages((prev) =>
        prev.includes(url) || prev.length >= MAX_IMAGE_COUNT ? prev : [...prev, url],
      );
    } catch (uploadFailure) {
      setUploadError(uploadFailure?.message || '이미지 업로드에 실패했어요. 다시 시도해주세요.');
    }
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, itemIndex) => itemIndex !== index));
  };

  const handleAddTag = (event) => {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    const next = tagInput.replace(/^#+/, '').trim();
    if (!next) return;
    if (tags.length >= MAX_TAG_COUNT) {
      setTagError(`태그는 최대 ${MAX_TAG_COUNT}개까지 추가할 수 있어요.`);
      return;
    }
    if (next.length > 20) {
      setTagError('태그는 20자 이하로 입력해주세요.');
      return;
    }
    if (tags.includes(next)) {
      setTagError('이미 추가한 태그예요.');
      return;
    }
    setTags((prev) => [...prev, next]);
    setTagInput('');
    setTagError('');
  };

  const removeTag = (tag) => {
    setTags((prev) => prev.filter((item) => item !== tag));
    setTagError('');
  };

  const handlePriceChange = (event) => {
    setPrice(event.target.value.replace(/[^0-9]/g, '').slice(0, 9));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setTouched(true);
    if (!isActive || submitting) return;
    onSubmit({
      name: name.trim(),
      description: description.trim(),
      price: Number(price),
      tags,
      images,
    });
  };

  let validationMessage = '';
  if (touched && !isActive) {
    if (images.length === 0) validationMessage = '상품 이미지를 한 장 이상 등록해주세요.';
    else if (!name.trim()) validationMessage = '상품명을 입력해주세요.';
    else if (!description.trim()) validationMessage = '상품 소개를 입력해주세요.';
    else if (!Number.isFinite(priceNumber) || priceNumber < 0) validationMessage = '판매 가격을 입력해주세요.';
    else if (tags.length === 0) validationMessage = '상품 태그를 하나 이상 추가해주세요.';
  }

  return (
    <form className="article-form product-form" onSubmit={handleSubmit} noValidate>
      <div className="form-page-header">
        <h1 className="form-page-title">{pageHeading}</h1>
        <button
          type="submit"
          className="btn btn-primary form-submit"
          disabled={!isActive || submitting}
        >
          {submitting ? '처리 중...' : submitLabel}
        </button>
      </div>

      {notice}

      <div className="form-field">
        <span className="form-label">상품 이미지</span>
        <ul className="product-image-previews">
          {images.map((src, index) => (
            <li key={`${src}-${index}`} className="product-image-preview">
              <ImageWithFallback
                src={src}
                fallback={DEFAULT_PRODUCT_IMAGE}
                alt={`상품 이미지 ${index + 1}`}
                width="120"
                height="120"
              />
              <button
                type="button"
                className="product-image-remove"
                onClick={() => removeImage(index)}
                disabled={submitting}
                aria-label={`상품 이미지 ${index + 1} 삭제`}
              >
                <CloseIcon size={14} />
              </button>
            </li>
          ))}
          {images.length < MAX_IMAGE_COUNT ? (
            <li className="product-image-preview">
              <button
                type="button"
                className="product-image-add-button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadMutation.isPending || submitting}
                aria-label="상품 이미지 추가"
              >
                {uploadMutation.isPending ? (
                  <span className="product-image-uploading">업로드 중...</span>
                ) : (
                  <>
                    <PlusIcon size={24} />
                    <span>이미지 추가</span>
                  </>
                )}
              </button>
            </li>
          ) : null}
        </ul>
        <input
          ref={fileInputRef}
          id="product-image-file"
          className="visually-hidden"
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          disabled={uploadMutation.isPending || submitting}
        />
        <p className="form-hint">
          이미지는 최대 {MAX_IMAGE_COUNT}장, 5MB 이하 파일을 업로드할 수 있어요.
        </p>
        {uploadError ? (
          <p className="form-error error-message" role="alert">
            {uploadError}
          </p>
        ) : null}
      </div>

      <div className="form-field">
        <label className="form-label" htmlFor="product-name">
          상품명
        </label>
        <input
          id="product-name"
          type="text"
          className="form-input form-title-input"
          placeholder="상품명을 입력해주세요"
          value={name}
          maxLength={30}
          onChange={(event) => setName(event.target.value)}
          disabled={submitting}
          autoComplete="off"
        />
      </div>

      <div className="form-field">
        <label className="form-label" htmlFor="product-description">
          상품 소개
        </label>
        <textarea
          id="product-description"
          className="form-input product-description-input"
          placeholder="상품 소개를 입력해주세요"
          value={description}
          rows={6}
          onChange={(event) => setDescription(event.target.value)}
          disabled={submitting}
        />
      </div>

      <div className="form-field">
        <label className="form-label" htmlFor="product-price">
          판매 가격
        </label>
        <div className="price-input-wrap">
          <span className="price-prefix" aria-hidden="true">
            ₩
          </span>
          <input
            id="product-price"
            type="text"
            inputMode="numeric"
            className="form-input price-input"
            placeholder="판매 가격을 입력해주세요"
            value={price}
            onChange={handlePriceChange}
            disabled={submitting}
            autoComplete="off"
          />
          {Number.isFinite(priceNumber) ? (
            <span className="price-preview">{formatPrice(priceNumber)}원</span>
          ) : null}
        </div>
      </div>

      <div className="form-field">
        <label className="form-label" htmlFor="product-tags">
          태그
        </label>
        <div className="tag-input-wrap">
          {tags.map((tag) => (
            <span key={tag} className="product-tag product-tag-editable">
              #{tag}
              <button
                type="button"
                className="product-tag-remove"
                onClick={() => removeTag(tag)}
                disabled={submitting}
                aria-label={`${tag} 태그 삭제`}
              >
                <CloseIcon size={12} />
              </button>
            </span>
          ))}
          <input
            id="product-tags"
            type="text"
            className="tag-input"
            placeholder={
              tags.length >= MAX_TAG_COUNT
                ? '태그를 모두 추가했어요'
                : '태그를 입력하고 Enter를 눌러주세요'
            }
            value={tagInput}
            maxLength={21}
            onChange={(event) => setTagInput(event.target.value)}
            onKeyDown={handleAddTag}
            disabled={submitting || tags.length >= MAX_TAG_COUNT}
          />
        </div>
        <p className="form-hint">태그는 최대 {MAX_TAG_COUNT}개까지 추가할 수 있어요.</p>
        {tagError ? (
          <p className="form-error error-message" role="alert">
            {tagError}
          </p>
        ) : null}
      </div>

      {error ? (
        <p className="form-error error-message" role="alert">
          {error}
        </p>
      ) : null}
      {validationMessage && !error ? (
        <p className="form-error error-message" role="alert">
          {validationMessage}
        </p>
      ) : null}
    </form>
  );
}
