'use client';

import { useState, useTransition } from 'react';
import KebabMenu from '@/components/board/KebabMenu';
import { deleteCommentAction, updateCommentAction } from '@/app/(main)/boards/actions';
import { formatTimeAgo } from '@/utils/articleMeta';
import ProfileIcon from '@/assets/images/icons/ic_profile.svg';
import styles from './ArticleDetailPage.module.css';

// 댓글 하나. ⋮ 메뉴로 수정(PATCH) / 삭제(DELETE) 합니다.
export default function CommentItem({ articleId, comment }) {
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(comment.content);
  const [isPending, startTransition] = useTransition();

  const save = () =>
    startTransition(async () => {
      try {
        await updateCommentAction(articleId, comment.id, content);
        setIsEditing(false);
      } catch {
        alert('댓글을 수정하지 못했어요.');
      }
    });

  const remove = () => {
    if (!window.confirm('댓글을 삭제할까요?')) return;
    startTransition(async () => {
      try {
        await deleteCommentAction(articleId, comment.id);
      } catch {
        alert('댓글을 삭제하지 못했어요.');
      }
    });
  };

  const cancel = () => {
    setContent(comment.content);
    setIsEditing(false);
  };

  return (
    <li className={styles.comment}>
      {isEditing ? (
        <div className={styles.editBox}>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            aria-label="댓글 수정"
          />
        </div>
      ) : (
        <div className={styles.commentTop}>
          <p className={styles.commentContent}>{comment.content}</p>
          <KebabMenu label="댓글" onEdit={() => setIsEditing(true)} onDelete={remove} />
        </div>
      )}

      <div className={styles.commentBottom}>
        <div className={styles.commentAuthor}>
          <img src={comment.writer.image ?? ProfileIcon.src} alt="" width={32} height={32} />
          <div>
            <p className={styles.commentNickname}>{comment.writer.nickname}</p>
            <p className={styles.commentTime}>{formatTimeAgo(comment.createdAt)}</p>
          </div>
        </div>
        {isEditing && (
          <div className={styles.editActions}>
            <button type="button" className={styles.cancelButton} onClick={cancel}>
              취소
            </button>
            <button
              type="button"
              className={styles.primaryButton}
              onClick={save}
              disabled={!content.trim() || isPending}
            >
              수정 완료
            </button>
          </div>
        )}
      </div>
    </li>
  );
}
