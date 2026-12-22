'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { deleteArticle, getArticle } from '@/api/articleApi';
import KebabMenu from '@/components/board/KebabMenu';
import { formatDate, formatLikeCount, getLikeCount, getNickname } from '@/utils/articleMeta';
import HeartIcon from '@/assets/images/icons/ic_heart.svg';
import ProfileIcon from '@/assets/images/icons/ic_profile.svg';
import CommentSection from './CommentSection';
import styles from './ArticleDetailPage.module.css';

export default function ArticleDetailPage() {
  const router = useRouter();
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getArticle(id)
      .then(setArticle)
      .catch(() => setError('게시글을 찾을 수 없어요.'));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('게시글을 삭제할까요?')) return;
    try {
      await deleteArticle(id);
      router.push('/boards');
    } catch {
      alert('게시글을 삭제하지 못했어요.');
    }
  };

  if (error) {
    return (
      <main className={styles.container}>
        <p className={styles.message}>{error}</p>
        <BackButton />
      </main>
    );
  }

  if (!article) return <main className={styles.container} />;

  return (
    <main className={styles.container}>
      <article className={styles.article}>
        <div className={styles.titleRow}>
          <h1 className={styles.title}>{article.title}</h1>
          <KebabMenu
            label="게시글"
            onEdit={() => router.push(`/boards/${id}/edit`)}
            onDelete={handleDelete}
          />
        </div>

        <div className={styles.meta}>
          <img src={ProfileIcon.src} alt="" width={40} height={40} />
          <span className={styles.nickname}>{getNickname(article.id)}</span>
          <span className={styles.date}>{formatDate(article.createdAt)}</span>
          <span className={styles.divider} aria-hidden="true" />
          <span className={styles.likes}>
            <img src={HeartIcon.src} alt="좋아요" width={24} height={24} />
            {formatLikeCount(getLikeCount(article.id))}
          </span>
        </div>

        <p className={styles.content}>{article.content}</p>
      </article>

      <CommentSection articleId={id} />

      <BackButton />
    </main>
  );
}

function BackButton() {
  return (
    <Link href="/boards" className={styles.backButton}>
      목록으로 돌아가기 <span aria-hidden="true">↩</span>
    </Link>
  );
}
