'use client';

import { useState } from 'react';
import {
  DEFAULT_AVATAR_IMAGE,
  formatRelativeTime,
  getWriterNickname,
  resolveAvatarImage,
} from '@/lib/format';
import ImageWithFallback from './ImageWithFallback';
import KebabMenu from './KebabMenu';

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

  const menuItems = canManage
    ? [
        { key: 'edit', label: '수정하기', disabled: deleting, onClick: startEditing },
        { key: 'delete', label: '삭제하기', danger: true, disabled: deleting, onClick: handleDelete },
      ]
    : [];

  return (
    <li className="comment-item">
      {editing ? (
        <form className="comment-edit-form" onSubmit={handleSave}>
          <textarea
            className="form-input comment-textarea"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="댓글을 입력해주세요."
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
            <button
              type="button"
              className="text-button comment-edit-cancel"
              onClick={cancelEditing}
              disabled={saving}
            >
              취소
            </button>
            <button type="submit" className="btn btn-primary comment-edit-submit" disabled={!canSubmit}>
              {saving ? '저장 중...' : '수정 완료'}
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="comment-body-row">
            <p className="comment-content">{content}</p>
            <KebabMenu label="댓글 메뉴" items={menuItems} size={18} />
          </div>
          {error && (
            <p className="form-error error-message" role="alert">
              {error}
            </p>
          )}
        </>
      )}

      <div className="comment-meta">
        <ImageWithFallback
          className="meta-avatar comment-avatar"
          src={resolveAvatarImage(writer && writer.image)}
          fallback={DEFAULT_AVATAR_IMAGE}
          alt=""
          width="32"
          height="32"
        />
        <span className="comment-author-name">{getWriterNickname(writer)}</span>
        <span className="comment-time">{formatRelativeTime(comment?.createdAt)}</span>
      </div>
    </li>
  );
}
