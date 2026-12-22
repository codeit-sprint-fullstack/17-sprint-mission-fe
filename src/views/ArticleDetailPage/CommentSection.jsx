'use client';

import { useEffect, useState } from 'react';
import {
  createArticleComment,
  deleteComment,
  getArticleComments,
  updateComment,
} from '@/api/articleApi';
import KebabMenu from '@/components/board/KebabMenu';
import { formatTimeAgo, getNickname } from '@/utils/articleMeta';
import ProfileIcon from '@/assets/images/icons/ic_profile.svg';
import EmptyImage from '@/assets/images/icons/img_comment_empty.svg';
import styles from './ArticleDetailPage.module.css';

const PAGE_SIZE = 5;

export default function CommentSection({ articleId }) {
  const [comments, setComments] = useState([]);
  const [nextCursor, setNextCursor] = useState(null); // cursor 페이지네이션: 다음 페이지 시작점
  const [newContent, setNewContent] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editContent, setEditContent] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    getArticleComments(articleId, { take: PAGE_SIZE })
      .then(({ data, nextCursor: cursor }) => {
        setComments(data);
        setNextCursor(cursor);
      })
      .catch(() => setComments([]))
      .finally(() => setIsLoaded(true));
  }, [articleId]);

  const loadMore = async () => {
    const { data, nextCursor: cursor } = await getArticleComments(articleId, {
      cursor: nextCursor,
      take: PAGE_SIZE,
    });
    setComments((prev) => [...prev, ...data]);
    setNextCursor(cursor);
  };

  const handleCreate = async (event) => {
    event.preventDefault();
    if (!newContent.trim()) return;
    try {
      const created = await createArticleComment(articleId, { content: newContent.trim() });
      setComments((prev) => [created, ...prev]); // 새 댓글은 맨 위에
      setNewContent('');
    } catch {
      alert('댓글을 등록하지 못했어요.');
    }
  };

  const startEdit = (comment) => {
    setEditingId(comment.id);
    setEditContent(comment.content);
  };

  const handleUpdate = async () => {
    if (!editContent.trim()) return;
    try {
      const updated = await updateComment(editingId, { content: editContent.trim() });
      setComments((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
      setEditingId(null);
    } catch {
      alert('댓글을 수정하지 못했어요.');
    }
  };

  const handleDelete = async (commentId) => {
    if (!window.confirm('댓글을 삭제할까요?')) return;
    try {
      await deleteComment(commentId);
      setComments((prev) => prev.filter((c) => c.id !== commentId));
    } catch {
      alert('댓글을 삭제하지 못했어요.');
    }
  };

  return (
    <section className={styles.comments}>
      <form onSubmit={handleCreate} className={styles.commentForm}>
        <label htmlFor="new-comment" className={styles.commentLabel}>
          댓글달기
        </label>
        <textarea
          id="new-comment"
          value={newContent}
          onChange={(e) => setNewContent(e.target.value)}
          placeholder="댓글을 입력해주세요."
        />
        {/* 요구사항: 댓글 입력값이 있어야 '등록' 버튼 활성화 */}
        <button type="submit" className={styles.primaryButton} disabled={!newContent.trim()}>
          등록
        </button>
      </form>

      {isLoaded && comments.length === 0 && (
        <div className={styles.empty}>
          <img src={EmptyImage.src} alt="" width={140} height={140} />
          <p>
            아직 댓글이 없어요,
            <br />
            지금 댓글을 달아보세요!
          </p>
        </div>
      )}

      <ul className={styles.commentList}>
        {comments.map((comment) => (
          <li key={comment.id} className={styles.comment}>
            {editingId === comment.id ? (
              <div className={styles.editBox}>
                <textarea
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  aria-label="댓글 수정"
                />
              </div>
            ) : (
              <div className={styles.commentTop}>
                <p className={styles.commentContent}>{comment.content}</p>
                <KebabMenu
                  label="댓글"
                  onEdit={() => startEdit(comment)}
                  onDelete={() => handleDelete(comment.id)}
                />
              </div>
            )}

            <div className={styles.commentBottom}>
              <div className={styles.commentAuthor}>
                <img src={ProfileIcon.src} alt="" width={32} height={32} />
                <div>
                  <p className={styles.commentNickname}>{getNickname(comment.id)}</p>
                  <p className={styles.commentTime}>{formatTimeAgo(comment.createdAt)}</p>
                </div>
              </div>
              {editingId === comment.id && (
                <div className={styles.editActions}>
                  <button type="button" className={styles.cancelButton} onClick={() => setEditingId(null)}>
                    취소
                  </button>
                  <button
                    type="button"
                    className={styles.primaryButton}
                    onClick={handleUpdate}
                    disabled={!editContent.trim()}
                  >
                    수정 완료
                  </button>
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>

      {nextCursor && (
        <button type="button" className={styles.moreButton} onClick={loadMore}>
          댓글 더보기
        </button>
      )}
    </section>
  );
}
