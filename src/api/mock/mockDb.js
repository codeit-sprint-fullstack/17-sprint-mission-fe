// 백엔드 대신 동작하는 "가짜 서버"입니다.
// 백엔드(17-sprint-mission-be)와 같은 모양의 응답을 돌려주므로, 나중에 BASE_URL 만 넣으면 실제 서버로 바뀝니다.
// 데이터는 브라우저 localStorage 에 저장되어 새로고침해도 남아 있습니다.
import { mockArticles, mockComments, mockProducts } from './mockData';

const STORAGE_KEY = 'panda-market-mock-db';

function createInitialDb() {
  return {
    articles: mockArticles,
    comments: mockComments,
    products: mockProducts,
    nextId: {
      article: mockArticles.length + 1,
      comment: mockComments.length + 1,
      product: mockProducts.length + 1,
    },
  };
}

let db = null;

function load() {
  if (db) return db;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    db = saved ? JSON.parse(saved) : createInitialDb();
  } catch {
    db = createInitialDb(); // 저장소를 못 쓰는 환경(시크릿 모드 등)에서는 메모리에만 둡니다.
  }
  return db;
}

function save() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch {
    // 저장 실패해도 화면은 계속 동작합니다.
  }
}

// 실제 네트워크처럼 아주 잠깐 기다렸다가 결과를 돌려줍니다.
const respond = (value) => new Promise((resolve) => setTimeout(() => resolve(structuredClone(value)), 150));
const notFound = (name) => Promise.reject(new Error(name));

const pickArticle = ({ id, title, content, createdAt }) => ({ id, title, content, createdAt });
const pickComment = ({ id, content, createdAt }) => ({ id, content, createdAt });
const includesWord = (text, word) => text.toLowerCase().includes(word.toLowerCase());

// offset 페이지네이션: 정렬 → 검색 → skip 개 건너뛰고 take 개
function paginate(list, { skip = 0, take = 10, orderBy, word }, fields) {
  let result = word ? list.filter((item) => fields.some((field) => includesWord(item[field], word))) : list;
  result = [...result].sort((a, b) =>
    orderBy === 'recent' ? new Date(b.createdAt) - new Date(a.createdAt) : a.id - b.id,
  );
  return { count: result.length, data: result.slice(Number(skip), Number(skip) + Number(take)) };
}

/* ---------- 게시글 ---------- */

export function listArticles(params) {
  const { count, data } = paginate(load().articles, params, ['title', 'content']);
  return respond({ count, data: data.map(pickArticle) });
}

export function getArticle(id) {
  const article = load().articles.find((item) => item.id === Number(id));
  return article ? respond(pickArticle(article)) : notFound('Article not found');
}

export function createArticle({ title, content }) {
  const now = new Date().toISOString();
  const article = { id: load().nextId.article++, title: title.trim(), content, createdAt: now, updatedAt: now };
  db.articles.push(article);
  save();
  return respond(pickArticle(article));
}

export function updateArticle(id, changes) {
  const article = load().articles.find((item) => item.id === Number(id));
  if (!article) return notFound('Not found');
  Object.assign(article, changes, { updatedAt: new Date().toISOString() });
  save();
  return respond(pickArticle(article));
}

export function deleteArticle(id) {
  const exists = load().articles.some((item) => item.id === Number(id));
  if (!exists) return notFound('Not found');
  db.articles = db.articles.filter((item) => item.id !== Number(id));
  db.comments = db.comments.filter((item) => item.articleId !== Number(id)); // onDelete: Cascade 와 같은 동작
  save();
  return respond(null);
}

/* ---------- 댓글 ---------- */

// parentKey: 'articleId' 또는 'productId'
export function listComments(parentKey, parentId, { cursor, take = 10 } = {}) {
  const parentList = parentKey === 'articleId' ? load().articles : load().products;
  if (!parentList.some((item) => item.id === Number(parentId))) {
    return notFound(parentKey === 'articleId' ? 'Article not found' : 'Product not found');
  }

  // cursor 페이지네이션: 최신 댓글(id 큰 것)부터, cursor 보다 작은 id 만
  const all = db.comments
    .filter((item) => item[parentKey] === Number(parentId))
    .filter((item) => !cursor || item.id < Number(cursor))
    .sort((a, b) => b.id - a.id);
  const data = all.slice(0, take);
  const nextCursor = all.length > take ? data[data.length - 1].id : null;
  return respond({ nextCursor, data: data.map(pickComment) });
}

export function createComment(parentKey, parentId, { content }) {
  const parentList = parentKey === 'articleId' ? load().articles : load().products;
  if (!parentList.some((item) => item.id === Number(parentId))) {
    return notFound(parentKey === 'articleId' ? 'Article not found' : 'Product not found');
  }
  const now = new Date().toISOString();
  const comment = { id: db.nextId.comment++, [parentKey]: Number(parentId), content, createdAt: now, updatedAt: now };
  db.comments.push(comment);
  save();
  return respond(pickComment(comment));
}

export function updateComment(id, { content }) {
  const comment = load().comments.find((item) => item.id === Number(id));
  if (!comment) return notFound('Not found');
  Object.assign(comment, { content, updatedAt: new Date().toISOString() });
  save();
  return respond(pickComment(comment));
}

export function deleteComment(id) {
  const exists = load().comments.some((item) => item.id === Number(id));
  if (!exists) return notFound('Not found');
  db.comments = db.comments.filter((item) => item.id !== Number(id));
  save();
  return respond(null);
}

/* ---------- 상품 ---------- */

export function listProducts(params) {
  return respond(paginate(load().products, params, ['name', 'description']));
}

export function createProduct(product) {
  const now = new Date().toISOString();
  const created = { id: load().nextId.product++, favoriteCount: 0, ...product, createdAt: now, updatedAt: now };
  db.products.push(created);
  save();
  return respond(created);
}
