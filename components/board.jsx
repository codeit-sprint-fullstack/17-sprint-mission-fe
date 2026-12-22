"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as api from "@/lib/api";

function Icon({ name, ...props }) {
  return (
    <Image
      unoptimized
      className={"icon icon-" + name}
      src={"/images/icons/" + name + ".svg"}
      alt=""
      width="20"
      height="20"
      {...props}
    />
  );
}
function date(value) {
  return new Date(value).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
}
function relative(value) {
  const hours = Math.max(
    0,
    Math.floor((Date.now() - new Date(value)) / 3600000),
  );
  return hours < 1
    ? "방금 전"
    : hours < 24
      ? `${hours}시간 전`
      : `${Math.floor(hours / 24)}일 전`;
}
function Writer({ article, comment = false }) {
  return (
    <div className="writer">
      <Image
        unoptimized
        className="avatar"
        src="/images/icons/profile.svg"
        alt=""
        width="24"
        height="24"
      />
      <span className={comment ? "writer-stack" : ""}>
        <span>{article.writer?.nickname || "총명한판다"}</span>
        <time dateTime={article.createdAt}>
          {comment ? relative(article.createdAt) : date(article.createdAt)}
        </time>
      </span>
    </div>
  );
}
function Likes({ count }) {
  return (
    <span className="likes">
      <Icon name="heart" />
      {count > 9999 ? "9999+" : count || 0}
    </span>
  );
}
function ErrorMessage({ message }) {
  return message ? (
    <p role="alert" className="error">
      {message}
    </p>
  ) : null;
}
function Loading() {
  return (
    <div className="loading" role="status">
      게시글을 불러오는 중이에요…
    </div>
  );
}
function BackLink() {
  return (
    <div className="back-wrap">
      <Link href="/articles" className="button back-button">
        목록으로 돌아가기 <Icon name="back" />
      </Link>
    </div>
  );
}

export function ArticleList() {
  const [best, setBest] = useState([]);
  const [result, setResult] = useState({ list: [], totalCount: 0 });
  const [keyword, setKeyword] = useState("");
  const [orderBy, setOrderBy] = useState("recent");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    api
      .getArticles(
        { pageSize: 3, orderBy: "recent" },
        { signal: controller.signal },
      )
      .then((data) => setBest(data.list))
      .catch((e) => {
        if (e.name !== "AbortError") setError(e.message);
      });
    return () => controller.abort();
  }, [attempt]);
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => {
      setLoading(true);
      setError("");
      api
        .getArticles(
          { page, pageSize: 10, orderBy, keyword },
          { signal: controller.signal },
        )
        .then(setResult)
        .catch((e) => {
          if (e.name !== "AbortError") setError(e.message);
        })
        .finally(() => {
          if (!controller.signal.aborted) setLoading(false);
        });
    }, 250);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [page, orderBy, keyword, attempt]);
  return (
    <div className="container list-page">
      <section aria-labelledby="best-heading">
        <h1 id="best-heading">베스트 게시글</h1>
        <div className="best-grid">
          {best.map((article) => (
            <Link
              className="best-card"
              href={`/articles/${article.id}`}
              key={article.id}
            >
              <span className="best-badge">
                <Image
                  unoptimized
                  src="/images/icons/trophy.svg"
                  width="16"
                  height="16"
                  alt=""
                />
                Best
              </span>
              <div className="best-body">
                <h2>{article.title}</h2>
                <Image
                  unoptimized
                  src="/images/laptop.jpg"
                  alt=""
                  width="72"
                  height="72"
                />
              </div>
              <div className="best-meta">
                <span>{article.writer?.nickname || "총명한판다"}</span>
                <Likes count={article.likeCount} />
                <time dateTime={article.createdAt}>
                  {date(article.createdAt)}
                </time>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="articles-section" aria-labelledby="articles-heading">
        <div className="section-top">
          <h2 id="articles-heading">게시글</h2>
          <Link href="/articles/new" className="button">
            글쓰기
          </Link>
        </div>
        <div className="filters">
          <label className="search">
            <Icon name="search" />
            <input
              aria-label="게시글 제목 검색"
              value={keyword}
              onChange={(event) => {
                setKeyword(event.target.value);
                setPage(1);
              }}
              placeholder="검색할 게시글 제목을 입력해주세요"
              type="search"
            />
          </label>
          <label className="sort">
            <span className="sr-only">게시글 정렬</span>
            <select
              value={orderBy}
              onChange={(event) => {
                setOrderBy(event.target.value);
                setPage(1);
              }}
            >
              <option value="recent">최신순</option>
              <option value="like">좋아요순</option>
            </select>
          </label>
        </div>
        <ErrorMessage message={error} />
        {error && (
          <button
            className="text-button"
            onClick={() => setAttempt(attempt + 1)}
          >
            다시 시도
          </button>
        )}
        {loading ? (
          <Loading />
        ) : !result.list.length ? (
          <div className="empty">
            <Image
              unoptimized
              className="empty-illustration"
              src="/images/icons/empty-bubbles.svg"
              alt=""
              width="96"
              height="96"
            />
            <p>{keyword ? "검색 결과가 없어요." : "아직 게시글이 없어요."}</p>
            <span>새로운 이야기를 나눠보세요!</span>
          </div>
        ) : (
          <div className="article-list">
            {result.list.map((article) => (
              <Link
                href={`/articles/${article.id}`}
                className="article-row"
                key={article.id}
              >
                <div className="row-top">
                  <h3>{article.title}</h3>
                  <Image
                    unoptimized
                    src="/images/laptop.jpg"
                    alt=""
                    width="72"
                    height="72"
                  />
                </div>
                <div className="row-meta">
                  <Writer article={article} />
                  <Likes count={article.likeCount} />
                </div>
              </Link>
            ))}
          </div>
        )}
        {result.totalCount > 10 && (
          <nav className="pagination" aria-label="게시글 페이지">
            {Array.from(
              { length: Math.ceil(result.totalCount / 10) },
              (_, index) => (
                <button
                  key={index}
                  aria-current={page === index + 1 ? "page" : undefined}
                  onClick={() => setPage(index + 1)}
                >
                  {index + 1}
                </button>
              ),
            )}
          </nav>
        )}
      </section>
    </div>
  );
}

export function ArticleEditor({ id }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(Boolean(id));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const lock = useRef(false);
  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();
    api
      .getArticle(id, { signal: controller.signal })
      .then((article) => {
        setTitle(article.title);
        setContent(article.content);
      })
      .catch((e) => {
        if (e.name !== "AbortError") setError(e.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [id]);
  async function submit(event) {
    event.preventDefault();
    if (lock.current || !title.trim() || !content.trim()) return;
    lock.current = true;
    setBusy(true);
    setError("");
    try {
      const article = id
        ? await api.patchArticle(id, { title, content })
        : await api.postArticle({ title, content });
      router.push(`/articles/${article.id}`);
    } catch (e) {
      setError(e.message);
      lock.current = false;
      setBusy(false);
    }
  }
  return (
    <div className="container editor-page">
      <form onSubmit={submit}>
        <div className="section-top">
          <h1>{id ? "게시글 수정" : "게시글 쓰기"}</h1>
          <button
            className="button"
            disabled={busy || loading || !title.trim() || !content.trim()}
          >
            {busy ? "저장 중…" : id ? "수정" : "등록"}
          </button>
        </div>
        <ErrorMessage message={error} />
        {loading ? (
          <Loading />
        ) : (
          <>
            <label className="field-label" htmlFor="title">
              *제목
            </label>
            <input
              id="title"
              className="text-input"
              placeholder="제목을 입력해주세요"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={200}
              required
              disabled={busy}
            />
            <label className="field-label" htmlFor="content">
              *내용
            </label>
            <textarea
              id="content"
              className="text-input article-content"
              placeholder="내용을 입력해주세요"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              maxLength={10000}
              required
              disabled={busy}
            />
          </>
        )}
      </form>
    </div>
  );
}

function MoreMenu({ onEdit, onDelete, busy }) {
  return (
    <details className="more-menu">
      <summary aria-label="수정 및 삭제 메뉴">
        <Image
          unoptimized
          src="/images/icons/more.svg"
          alt=""
          width="24"
          height="24"
        />
      </summary>
      <div className="menu-panel">
        <button type="button" disabled={busy} onClick={onEdit}>
          수정하기
        </button>
        <button type="button" disabled={busy} onClick={onDelete}>
          삭제하기
        </button>
      </div>
    </details>
  );
}
function Comment({ comment, articleId, onChanged, onError }) {
  const [editing, setEditing] = useState(false);
  const [content, setContent] = useState(comment.content);
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  async function mutate(remove = false) {
    if (lock.current || (!remove && !content.trim())) return;
    if (remove && !window.confirm("이 댓글을 삭제할까요?")) return;
    lock.current = true;
    setBusy(true);
    try {
      if (remove) await api.deleteArticleComment(articleId, comment.id);
      else await api.patchArticleComment(articleId, comment.id, { content });
      await onChanged();
      setEditing(false);
    } catch (e) {
      onError(e.message);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  return (
    <article className="comment">
      {editing ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            mutate();
          }}
        >
          <label className="sr-only" htmlFor={`comment-${comment.id}`}>
            댓글 수정
          </label>
          <textarea
            id={`comment-${comment.id}`}
            className="text-input"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            maxLength={10000}
            disabled={busy}
            autoFocus
          />
          <div className="comment-actions">
            <button
              type="button"
              className="text-button"
              disabled={busy}
              onClick={() => {
                setEditing(false);
                setContent(comment.content);
              }}
            >
              취소
            </button>
            <button className="button small" disabled={busy || !content.trim()}>
              {busy ? "저장 중…" : "수정"}
            </button>
          </div>
        </form>
      ) : (
        <>
          <p className="comment-text">{comment.content}</p>
          <MoreMenu
            busy={busy}
            onEdit={() => setEditing(true)}
            onDelete={() => mutate(true)}
          />
        </>
      )}
      <Writer article={comment} comment />
    </article>
  );
}

export function ArticleDetail({ id }) {
  const router = useRouter();
  const [article, setArticle] = useState(null);
  const [comments, setComments] = useState([]);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const lock = useRef(false);
  useEffect(() => {
    const controller = new AbortController();
    Promise.all([
      api.getArticle(id, { signal: controller.signal }),
      api.getArticleComments(id, { signal: controller.signal }),
    ])
      .then(([item, list]) => {
        setArticle(item);
        setComments(list);
      })
      .catch((e) => {
        if (e.name !== "AbortError") setError(e.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [id]);
  async function refreshComments() {
    setComments(await api.getArticleComments(id));
  }
  async function removeArticle() {
    if (lock.current || !window.confirm("게시글과 댓글을 모두 삭제할까요?"))
      return;
    lock.current = true;
    setBusy(true);
    setError("");
    try {
      await api.deleteArticle(id);
      router.replace("/articles");
    } catch (e) {
      setError(e.message);
      lock.current = false;
      setBusy(false);
    }
  }
  async function submitComment(event) {
    event.preventDefault();
    if (lock.current || !content.trim()) return;
    lock.current = true;
    setBusy(true);
    setError("");
    try {
      const created = await api.postArticleComment(id, { content });
      setComments((items) => [created, ...items]);
      setContent("");
    } catch (e) {
      setError(e.message);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  if (loading)
    return (
      <div className="container">
        <Loading />
      </div>
    );
  if (!article)
    return (
      <div className="container">
        <ErrorMessage message={error || "게시글을 찾을 수 없습니다."} />
        <BackLink />
      </div>
    );
  return (
    <div className="container detail-page">
      <article>
        <div className="detail-heading">
          <h1>{article.title}</h1>
          <MoreMenu
            busy={busy}
            onEdit={() => router.push(`/articles/${id}/edit`)}
            onDelete={removeArticle}
          />
          <div className="detail-meta">
            <Writer article={article} />
            <div className="detail-likes">
              <Likes count={article.likeCount} />
            </div>
          </div>
        </div>
        <p className="detail-content">{article.content}</p>
      </article>
      <ErrorMessage message={error} />
      <form className="comment-form" onSubmit={submitComment}>
        <label className="field-label" htmlFor="new-comment">
          댓글달기
        </label>
        <textarea
          id="new-comment"
          className="text-input"
          placeholder="댓글을 입력해주세요."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          maxLength={10000}
          disabled={busy}
        />
        <div className="comment-actions">
          <button className="button small" disabled={busy || !content.trim()}>
            {busy ? "처리 중…" : "등록"}
          </button>
        </div>
      </form>
      <section aria-label="댓글 목록" className="comments">
        {comments.length ? (
          comments.map((comment) => (
            <Comment
              key={comment.id}
              comment={comment}
              articleId={id}
              onChanged={refreshComments}
              onError={setError}
            />
          ))
        ) : (
          <div className="empty">
            <Image
              unoptimized
              className="empty-illustration"
              src="/images/icons/empty-bubbles.svg"
              alt=""
              width="96"
              height="96"
            />
            <p>아직 댓글이 없어요.</p>
            <span>지금 댓글을 달아보세요!</span>
          </div>
        )}
      </section>
      <BackLink />
    </div>
  );
}
