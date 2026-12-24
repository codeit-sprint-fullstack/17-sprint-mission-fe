import Link from 'next/link';
import { getArticles } from '@/lib/api';
import { formatDate, formatLikeCount } from '@/utils/articleMeta';
import DefaultImage from '@/assets/images/icons/img_default.svg';
import HeartIcon from '@/assets/images/icons/ic_heart.svg';
import MedalIcon from '@/assets/images/icons/ic_medal.svg';
import ProfileIcon from '@/assets/images/icons/ic_profile.svg';
import BoardsToolbar from './BoardsToolbar';
import styles from './BoardsPage.module.css';

// shortcut: 게시글을 한 번에 최대 100개까지만 보여줍니다. 글이 많아지면 페이지네이션/무한스크롤로 바꾸세요.
const LIST_SIZE = 100;

function Thumbnail({ image }) {
  // 이미지가 없는 글은 디폴트 이미지로 보여줍니다.
  return (
    <div className={styles.thumbnail}>
      <img src={image ?? DefaultImage.src} alt="" />
    </div>
  );
}

function Likes({ count }) {
  return (
    <span className={styles.likes}>
      <img src={HeartIcon.src} alt="좋아요" width={16} height={16} />
      {formatLikeCount(count)}
    </span>
  );
}

// 서버 컴포넌트: 서버에서 데이터를 받아 HTML 을 만들어 보냅니다.
export default async function BoardsPage({ keyword, orderBy }) {
  const [best, all] = await Promise.all([
    getArticles({ orderBy: 'recent', pageSize: 3 }), // 베스트 게시글: 최신순 3개
    getArticles({ orderBy, keyword, pageSize: LIST_SIZE }),
  ]);

  return (
    <main className={styles.container}>
      {best.list.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>베스트 게시글</h2>
          {/* 태블릿은 2개, 모바일은 1개만 보이도록 CSS 로 숨김 */}
          <ul className={styles.bestList}>
            {best.list.map((article) => (
              <li key={article.id} className={styles.bestItem}>
                <Link href={`/boards/${article.id}`} className={styles.bestCard}>
                  <span className={styles.badge}>
                    <img src={MedalIcon.src} alt="" width={16} height={16} />
                    Best
                  </span>
                  <div className={styles.bestBody}>
                    <p className={styles.bestTitle}>{article.title}</p>
                    <Thumbnail image={article.image} />
                  </div>
                  <div className={styles.bestFooter}>
                    <span className={styles.meta}>
                      {article.writer.nickname}
                      <Likes count={article.likeCount} />
                    </span>
                    <span className={styles.date}>{formatDate(article.createdAt)}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className={styles.section}>
        <div className={styles.listHeader}>
          <h2 className={styles.sectionTitle}>게시글</h2>
          <Link href="/boards/new" className={styles.writeButton}>
            글쓰기
          </Link>
        </div>

        <BoardsToolbar keyword={keyword} orderBy={orderBy} />

        {all.list.length === 0 && (
          <p className={styles.message}>
            {keyword ? `'${keyword}'(으)로 검색된 게시글이 없어요.` : '아직 게시글이 없어요.'}
          </p>
        )}

        <ul className={styles.list}>
          {all.list.map((article) => (
            <li key={article.id}>
              <Link href={`/boards/${article.id}`} className={styles.row}>
                <div className={styles.rowBody}>
                  <p className={styles.rowTitle}>{article.title}</p>
                  <Thumbnail image={article.image} />
                </div>
                <div className={styles.rowFooter}>
                  <span className={styles.meta}>
                    <img src={ProfileIcon.src} alt="" width={24} height={24} />
                    <span>{article.writer.nickname}</span>
                    <span className={styles.date}>{formatDate(article.createdAt)}</span>
                  </span>
                  <Likes count={article.likeCount} />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
