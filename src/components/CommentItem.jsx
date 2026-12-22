'use client';

import { useState } from 'react';
import {
  DEFAULT_AVATAR_IMAGE,
  formatDate,
  getWriterNickname,
  resolveAvatarImage,
} from '@/lib/format';
import ImageWithFallback from './ImageWithFallback';

export default function CommentItem({ comment, canManage, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(comment?.content || '');
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  const content = comment?.content || '';
  const writer = comment?.writer;
  const canSubmit = draft.trim().length > 0 && !saving;

  const startEditing = () => {
    setDraft(content);
    setError('');
    setEditing(true);
  };

  const cancelEditing = () => {
    setDraft(content);
    setError('');
    setEditing(false);
  };

  const handleSave = async (event) => {
    event.preventDefault();
    if (!canSubmit) return;
    setSaving(true);
    setError('');
    try {
      await onUpdate(comment.id, draft.trim());
      setEditing(false);
    } catch (err) {
      setError(err?.message || '댓글 수정에 실패했어요.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (deleting) return;
    if (typeof window !== 'undefined' && !window.confirm('댓글을 삭제하시겠어요?')) return;
    setDeleting(true);
    setError('');
    try {
      await onDelete(comment.id);
    } catch (err) {
      setError(err?.message || '댓글 삭제에 실패했어요.');
      setDeleting(false);
    }
  };

  return (
    <li className="comment-item">
      <div className="comment-header">
        <span className="comment-writer">
          <ImageWithFallback
            className="meta-avatar"
            src={resolveAvatarImage(writer && writer.image)}
            fallback={DEFAULT_AVATAR_IMAGE}
            alt=""
            width="32"
            height="32"
          />
          <span className="comment-author">
            <span className="meta-nickname">{getWriterNickname(writer)}</span>
            <span className="meta-date">{formatDate(comment?.createdAt)}</span>
          </span>
        </span>
        {canManage && !editing && (
          <span className="comment-actions">
            <button type="button" className="text-button" onClick={startEditing} disabled={deleting}>
              수정
            </button>
            <button
              type="button"
              className="text-button text-button-danger"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting ? '삭제 중...' : '삭제'}
            </button>
          </span>
        )}
      </div>

      {editing ? (
        <form className="comment-edit-form" onSubmit={handleSave}>
          <textarea
            className="form-input comment-textarea"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="댓글을 입력해주세요"
            rows={3}
            disabled={saving}
            aria-label="댓글 수정"
          />
          {error && (
            <p className="form-error error-message" role="alert">
              {error}
            </p>
          )}
          <div className="comment-edit-actions">
            <button type="button" className="btn btn-secondary btn-small" onClick={cancelEditing} disabled={saving}>
              취소
            </button>
            <button type="submit" className="btn btn-primary btn-small" disabled={!canSubmit}>
              {saving ? '저장 중...' : '수정 완료'}
            </button>
          </div>
        </form>
      ) : (
        <>
          <p className="comment-content">{content}</p>
          {error && (
            <p className="form-error error-message" role="alert">
              {error}
            </p>
          )}
        </>
      )}
    </li>
  );
}
