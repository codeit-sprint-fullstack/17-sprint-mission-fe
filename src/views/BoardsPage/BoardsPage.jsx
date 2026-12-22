'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getArticles } from '@/api/articleApi';
import SortDropdown from '@/components/board/SortDropdown';
import { formatDate, formatLikeCount, getLikeCount, getNickname } from '@/utils/articleMeta';
import DefaultImage from '@/assets/images/icons/img_default.svg';
import HeartIcon from '@/assets/images/icons/ic_heart.svg';
import MedalIcon from '@/assets/images/icons/ic_medal.svg';
import ProfileIcon from '@/assets/images/icons/ic_profile.svg';
import SearchIcon from '@/assets/images/icons/ic_search.svg';
import styles from './BoardsPage.module.css';

// shortcut: 게시글 목록을 한 번에 최대 100개까지 가져옵니다. 게시글이 많아지면 페이지네이션/무한스크롤로 바꾸세요.
const LIST_SIZE = 100;

function Thumbnail() {
  // 요구사항: 이미지는 디폴트 이미지로 프론트엔드에서 처리
  return (
    <div className={styles.thumbnail}>
      <img src={DefaultImage.src} alt="" />
    </div>
  );
}

function Likes({ id }) {
  return (
    <span className={styles.likes}>
      <img src={HeartIcon.src} alt="좋아요" width={16} height={16} />
      {formatLikeCount(getLikeCount(id))}
    </span>
  );
}

// 베스트 게시글: 최신순 3개를 요청합니다. (태블릿은 2개, 모바일은 1개만 보이도록 CSS 로 숨김)
function BestArticles() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    getArticles({ orderBy: 'recent', take: 3 })
      .then(({ data }) => setArticles(data))
      .catch(() => setArticles([]));
  }, []);

  if (articles.length === 0) return null;

  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>베스트 게시글</h2>
      <ul className={styles.bestList}>
        {articles.map((article) => (
          <li key={article.id} className={styles.bestItem}>
            <Link href={`/boards/${article.id}`} className={styles.bestCard}>
              <span className={styles.badge}>
                <img src={MedalIcon.src} alt="" width={16} height={16} />
                Best
              </span>
              <div className={styles.bestBody}>
                <p className={styles.bestTitle}>{article.title}</p>
                <Thumbnail />
              </div>
              <div className={styles.bestFooter}>
                <span className={styles.meta}>
                  {getNickname(article.id)}
                  <Likes id={article.id} />
                </span>
                <span className={styles.date}>{formatDate(article.createdAt)}</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ArticleList() {
  const [articles, setArticles] = useState([]);
  const [orderBy, setOrderBy] = useState('recent');
  const [word, setWord] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // 검색어를 칠 때마다 요청하지 않도록, 입력이 0.3초 멈추면 요청합니다.
    const timer = setTimeout(() => {
      setIsLoading(true);
      getArticles({ orderBy, word: word.trim(), take: LIST_SIZE })
        .then(({ data }) => {
          setArticles(data);
          setError('');
        })
        .catch(() => setError('게시글을 불러오지 못했어요.'))
        .finally(() => setIsLoading(false));
    }, 300);
    return () => clearTimeout(timer);
  }, [orderBy, word]);

  return (
    <section className={styles.section}>
      <div className={styles.listHeader}>
        <h2 className={styles.sectionTitle}>게시글</h2>
        <Link href="/boards/new" className={styles.writeButton}>
          글쓰기
        </Link>
      </div>

      <div className={styles.toolbar}>
        <label className={styles.search}>
          <img src={SearchIcon.src} alt="" width={24} height={24} />
          <input
            value={word}
            onChange={(e) => setWord(e.target.value)}
            placeholder="검색할 게시글을 입력해주세요"
            aria-label="게시글 검색"
          />
        </label>
        <SortDropdown value={orderBy} onChange={setOrderBy} />
      </div>

      {error && <p className={styles.message}>{error}</p>}
      {!error && !isLoading && articles.length === 0 && (
        <p className={styles.message}>
          {word.trim() ? `'${word.trim()}'(으)로 검색된 게시글이 없어요.` : '아직 게시글이 없어요.'}
        </p>
      )}

      <ul className={styles.list}>
        {articles.map((article) => (
          <li key={article.id}>
            <Link href={`/boards/${article.id}`} className={styles.row}>
              <div className={styles.rowBody}>
                <p className={styles.rowTitle}>{article.title}</p>
                <Thumbnail />
              </div>
              <div className={styles.rowFooter}>
                <span className={styles.meta}>
                  <img src={ProfileIcon.src} alt="" width={24} height={24} />
                  <span className={styles.nickname}>{getNickname(article.id)}</span>
                  <span className={styles.date}>{formatDate(article.createdAt)}</span>
                </span>
                <Likes id={article.id} />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function BoardsPage() {
  return (
    <main className={styles.container}>
      <BestArticles />
      <ArticleList />
    </main>
  );
}
