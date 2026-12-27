# 판다마켓 자유게시판 (코드잇 풀스택 스프린트 미션 7)

Next.js App Router로 만든 판다마켓 **자유게시판**입니다. 미션 6에서 만든 Express 백엔드 API와 연결해 게시글과 댓글을 조회·등록·수정·삭제합니다.

- 강사님 시작 코드(목 API)에서 출발해, API 함수를 내 백엔드에 맞게 바꾸고 화면을 구현했습니다.
- 모바일·태블릿·PC 반응형을 적용했습니다.

## 사용 기술

- Next.js 16 (App Router, Turbopack)
- React 19
- Tailwind CSS v4
- JavaScript (TypeScript 미사용)

## 주요 기능

### 게시글 목록 (`/articles`)

- 내 목록 API(`GET /api/articles`)를 offset·limit 방식으로 사용
- 베스트 게시글: 최신 순 3개를 요청 (모바일 1개, 태블릿 2개, PC 3개 표시)
- 제목 일부로 검색 (`?keyword=`)
- 드롭다운으로 "최신 순" 정렬 (`?orderBy=`), 검색해도 정렬 유지
- 이미지는 디폴트 이미지, 닉네임과 좋아요 수는 프론트에서 만든 임의값 (게시글 id로 계산해 새로고침해도 같은 값)
- 게시글을 누르면 상세 페이지로 이동, "글쓰기" 버튼으로 등록 페이지 이동

### 게시글 등록 (`/articles/new`)과 수정 (`/articles/[id]/edit`)

- 등록과 수정이 같은 폼 컴포넌트(`ArticleForm`)를 사용
- 제목과 내용을 모두 입력하면 버튼 활성화 (공백만 입력하면 비활성화)
- 등록은 POST 후 상세 페이지로 이동, 수정은 PATCH 후 상세 페이지로 이동

### 게시글 상세 (`/articles/[id]`)

- GET으로 조회, 없는 게시글이면 404 페이지
- ⋮ 메뉴에서 수정하기·삭제하기 (삭제는 확인 후 DELETE, 목록으로 이동)

### 댓글

- 댓글 목록 조회 (cursor 방식 API)
- 댓글을 입력하면 '등록' 버튼 활성화, POST로 등록하면 새로고침 없이 목록에 표시
- ⋮ 메뉴에서 그 자리에서 수정(PATCH)·삭제(DELETE)

## 구현 방식

- **서버 컴포넌트에서 데이터 조회**: 목록·상세 페이지가 서버에서 API를 불러 그립니다. 검색어와 정렬은 URL 쿼리에 담아 새로고침·뒤로 가기에도 유지됩니다.
- **Server Action으로 등록·수정·삭제**: 요청을 브라우저가 아니라 Next.js 서버가 보내므로, 백엔드 CORS 설정을 바꾸지 않아도 됩니다. 처리 후 `revalidatePath`로 화면을 갱신하고 `redirect`로 이동합니다.
- **목 데이터 전환**: `NEXT_PUBLIC_USE_MOCK=true`로 실행하면 백엔드 없이 `lib/mock.js`의 목 데이터로 동작합니다.
- **반응형 기준**: 모바일 ~767px(기본) / 태블릿 768px~(`md:`) / PC 1200px~(`xl:`). `app/globals.css`의 `@theme`에서 `xl`을 1200px로 바꿨습니다.

## 실행 방법

### 1. 백엔드 실행 (미션 6, 포트 3000)

```shell
npm run db:up   # PostgreSQL 컨테이너 실행 (Docker 필요)
npm run dev     # http://localhost:3000
```

### 2. 프론트엔드 실행 (포트 3001)

```shell
npm install
npm run dev     # http://localhost:3001
```

브라우저에서 http://localhost:3001/articles 를 엽니다.

### 환경 변수 (선택)

| 이름 | 기본값 | 설명 |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | `http://localhost:3000/api` | 백엔드 API 주소 |
| `NEXT_PUBLIC_USE_MOCK` | (없음) | `true`면 백엔드 없이 목 데이터 사용 |

## 사용한 백엔드 API

| 기능 | API |
| --- | --- |
| 게시글 목록 | `GET /api/articles?offset=&limit=&orderBy=recent&keyword=` |
| 게시글 등록·조회·수정·삭제 | `POST /api/articles`, `GET·PATCH·DELETE /api/articles/:id` |
| 댓글 목록·등록 | `GET /api/articles/:id/comments?cursor=&limit=`, `POST /api/articles/:id/comments` |
| 댓글 수정·삭제 | `PATCH·DELETE /api/comments/:id` |

## 폴더 구조

```
app/
  layout.jsx                 Header·Footer 공통 레이아웃
  globals.css                Tailwind와 반응형 기준
  articles/
    page.jsx                 게시글 목록
    new/page.jsx             게시글 등록
    [id]/page.jsx            게시글 상세 + 댓글
    [id]/edit/page.jsx       게시글 수정
    actions.js               Server Action (게시글·댓글 등록·수정·삭제)
components/                  Header, Footer, 게시글·댓글 컴포넌트, 공용 ⋮ 메뉴(KebabMenu)
lib/
  api.js                     백엔드 API 함수 (목 데이터 전환 포함)
  articleMeta.js             임의 닉네임·좋아요, 날짜·상대 시간, 정렬 항목
  mock.js                    목 데이터 (강사님 시작 코드)
```

## 아직 하지 않은 것

- (심화, 생략 가능) 기존 React 프로젝트의 홈·중고마켓 페이지를 Next.js로 옮기는 마이그레이션
