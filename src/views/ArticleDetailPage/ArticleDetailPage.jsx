import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getArticle, getArticleComments } from '@/lib/api';
import { formatDate, formatLikeCount } from '@/utils/articleMeta';
import HeartIcon from '@/assets/images/icons/ic_heart.svg';
import ProfileIcon from '@/assets/images/icons/ic_profile.svg';
import EmptyImage from '@/assets/images/icons/img_comment_empty.svg';
import ArticleMenu from './ArticleMenu';
import CommentForm from './CommentForm';
import CommentItem from './CommentItem';
import styles from './ArticleDetailPage.module.css';

// shortcut: 댓글은 최신 50개까지만 보여줍니다. 더 많아지면 cursor 로 '더보기'를 붙이세요.
const COMMENT_LIMIT = 50;

// 서버 컴포넌트: 게시글과 댓글을 서버에서 받아 그립니다.
export default async function ArticleDetailPage({ id }) {
  const article = await getArticle(id);
  if (!article) notFound(); // 없는 게시글이면 404 페이지

  const comments = await getArticleComments(id, COMMENT_LIMIT);

  return (
    <main className={styles.container}>
      <article className={styles.article}>
        <div className={styles.titleRow}>
          <h1 className={styles.title}>{article.title}</h1>
          <ArticleMenu id={id} />
        </div>

        <div className={styles.meta}>
          <img src={ProfileIcon.src} alt="" width={40} height={40} />
          <span className={styles.nickname}>{article.writer.nickname}</span>
          <span className={styles.date}>{formatDate(article.createdAt)}</span>
          <span className={styles.divider} aria-hidden="true" />
          <span className={styles.likes}>
            <img src={HeartIcon.src} alt="좋아요" width={24} height={24} />
            {formatLikeCount(article.likeCount)}
          </span>
        </div>

        <p className={styles.content}>{article.content}</p>
      </article>

      <section className={styles.comments}>
        <CommentForm articleId={id} />

        {comments.length === 0 ? (
          <div className={styles.empty}>
            <img src={EmptyImage.src} alt="" width={140} height={140} />
            <p>
              아직 댓글이 없어요,
              <br />
              지금 댓글을 달아보세요!
            </p>
          </div>
        ) : (
          <ul className={styles.commentList}>
            {comments.map((comment) => (
              <CommentItem key={comment.id} articleId={id} comment={comment} />
            ))}
          </ul>
        )}
      </section>

      <Link href="/boards" className={styles.backButton}>
        목록으로 돌아가기 <span aria-hidden="true">↩</span>
      </Link>
    </main>
  );
}
