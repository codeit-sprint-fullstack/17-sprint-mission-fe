# 판다마켓 (스프린트 미션 8)

Next.js(App Router) + TanStack React Query + axios + react-hook-form으로 구현한 판다마켓입니다.
자유게시판(스프린트 미션 7)을 React Query로 마이그레이션하고, 로그인/회원가입과 중고 마켓 상품 목록·상세·등록·수정·삭제·좋아요·댓글 기능을 추가했습니다.

## 실행 방법

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # ESLint 검사
npm run build    # 프로덕션 빌드
npm run start    # 프로덕션 서버 실행
```

### 환경 변수

`.env.local` 파일에 API 주소를 지정할 수 있습니다. 지정하지 않으면 아래 기본값을 사용합니다.

```bash
NEXT_PUBLIC_API_BASE_URL=https://panda-market-api.vercel.app
```

스프린트 미션 6 백엔드(`localhost:3002`)로 테스트할 때는 `.env.local`에 `NEXT_PUBLIC_API_BASE_URL=http://localhost:3002`를 지정하면 됩니다.

## 페이지 구성

| 경로 | 설명 |
| --- | --- |
| `/` | `/items`(중고 마켓)로 이동 |
| `/items` | 중고 마켓 상품 목록 (베스트 상품 4개, 검색·정렬·페이지네이션, 상품 등록하기) |
| `/items/[itemId]` | 상품 상세 (좋아요, 수정·삭제, 댓글 목록·등록·수정·삭제, 반응형) |
| `/items/new` | 상품 등록 (`POST /products`, 이미지 업로드 `POST /images/upload`) |
| `/items/[itemId]/edit` | 상품 수정 (`PATCH /products/[productId]`, 작성자 본인만) |
| `/signin` | 로그인 (`POST /auth/signIn`, react-hook-form) |
| `/signup` | 회원가입 (`POST /auth/signUp`, react-hook-form) |
| `/login` | `/signin`으로 이동 |
| `/boards` | 자유게시판 목록 (베스트 게시글 3개, 게시글 검색·정렬·페이지네이션) |
| `/boards/[id]` | 게시글 상세, 게시글 삭제, 댓글 목록·등록·수정·삭제 |
| `/addboard` | 게시글 등록 |
| `/boards/[id]/edit` | 게시글 수정 |

## 주요 구현 내용

### 공통 — TanStack React Query + axios

- `src/components/Providers.jsx`에서 `QueryClientProvider`를 구성하고 `src/app/layout.js`에서 앱 전체를 감싼다.
- `src/lib/queryClient.js`의 기본 옵션: `staleTime` 60초(목록·상세는 30초), `gcTime` 5분, `refetchOnWindowFocus`·`refetchOnReconnect` true, 4xx 응답은 재시도하지 않음.
- `src/lib/api.js`의 axios 인스턴스
  - request interceptor: `typeof window !== 'undefined'` 가드 후 `localStorage`의 `accessToken`을 모든 요청 헤더에 `Authorization: Bearer ${accessToken}`로 자동 첨부
  - response interceptor: 응답 본문만 반환, 실패 응답은 `{ message, details }`를 읽어 일관된 `ApiError(message, status, details)`로 변환, 401이면 만료 세션 정리
- 도메인별 API 함수(`src/lib/articles.js`, `src/lib/products.js`, `src/lib/comments.js`, `src/lib/users.js`)와 React Query 훅(`src/hooks/useArticles.js`, `src/hooks/useProducts.js`, `src/hooks/useUser.js`)으로 분리
- 기존 `fetch` 기반 자유게시판 코드(목록·상세·댓글·등록·수정·삭제)를 모두 React Query 훅으로 마이그레이션

### 로그인 / 회원가입 (`/signin`, `/signup`)

- 미션 2의 `login.html`·`signup.html`·`css/auth.css` 디자인(로고, 필드, 눈 아이콘, 간편 로그인 박스, 소셜 버튼 이미지)을 그대로 계승해 React 컴포넌트로 마이그레이션
- `react-hook-form`의 `useForm({ mode: 'onChange' })`으로 실시간 유효성 검사·에러 메시지 표시, `isValid` 기반 버튼 활성화
- 로그인 실패 시 이메일 input 아래 `이메일을 확인해 주세요.`, 비밀번호 input 아래 `비밀번호를 확인해 주세요.` 표시 + 실패 메시지 모달
- 회원가입: 비밀번호 확인이 다르면 `비밀번호가 일치하지 않아요.` 표시, 실패 시 모달
- 비밀번호 눈 모양 아이콘 토글(가려짐: 사선 있는 눈, 보임: 사선 없는 눈)
- 소셜 로그인: Google → `https://www.google.com`, Kakao → `https://www.kakaocorp.com/page`
- 성공 시 `accessToken`·`refreshToken`·`user`를 `localStorage`에 저장하고 `/items`로 이동, 이미 `accessToken`이 있으면 `/signin`·`/signup` 접근 시 `/items`로 이동

### GNB (`Header`)

- `useMe()`(`GET /users/me`)로 인가된 사용자의 닉네임·아바타를 표시하고 프로필 드롭다운에 로그아웃 버튼 제공
- 비인가 상태에서는 `로그인` 버튼 표시, `자유게시판` / `중고마켓` 내비게이션

### 중고 마켓 상품 목록 (`/items`)

- 베스트 상품: `GET /products?page=1&pageSize=4&orderBy=favorite`
- 판매 중인 상품: `GET /products?page=&pageSize=10&orderBy=recent|favorite&keyword=`
- 검색·정렬(`최신순`/`좋아요순`)·페이지네이션, 상품 카드 클릭 시 `/items/[itemId]` 이동
- **Prefetching**: 상품 카드에 마우스 호버/포커스하면 상세 데이터(`GET /products/{id}`)를, 페이지 버튼에 호버/포커스하면 다음 페이지 목록을 `queryClient.prefetchQuery`로 미리 요청
- **실시간 갱신**: 목록 쿼리 `refetchInterval` 60초 + `refetchOnWindowFocus` + 변경(mutation) 후 `invalidateQueries`

### 상품 상세 (`/items/[itemId]`)

- PC / Tablet(744~1199px) / Mobile(375~743px) 반응형 레이아웃
- `GET /products/{productId}` (미인가·401 시 `/signin`으로 이동)
- `목록으로 돌아가기` 버튼 → `/items`
- 좋아요 토글 `POST`/`DELETE /products/{productId}/favorite` → 응답으로 상세 캐시 갱신 + 목록 무효화
- 작성자 본인(`ownerId` 비교)만 수정(`/items/[itemId]/edit`)·삭제 가능, 삭제 전 확인 모달 필수
- 댓글: `GET /products/{productId}/comments`(커서 기반 더보기), `POST /products/{productId}/comments`, `PATCH /comments/{commentId}`, `DELETE /comments/{commentId}`
- 로딩 스켈레톤·에러 메시지·다시 시도 버튼

### 상품 등록 / 수정

- 이미지 업로드 `POST /images/upload`(최대 5장, 5MB 이하), 상품명·상품 소개·판매 가격·태그(Enter로 추가) 입력
- 등록 `POST /products`, 수정 `PATCH /products/{productId}`(작성자 본인만)

## 폴더 구조

```text
src/
  app/
    items/page.js               중고 마켓 목록
    items/[itemId]/page.js      상품 상세
    items/[itemId]/edit/page.js 상품 수정
    items/new/page.js           상품 등록
    boards/page.js              자유게시판 목록
    boards/[id]/page.js         게시글 상세
    boards/[id]/edit/page.js    게시글 수정
    addboard/page.js            게시글 등록
    signin/page.js              로그인
    signup/page.js              회원가입
    login/page.js               /signin으로 이동
    layout.js / globals.css     공통 레이아웃·스타일
  components/                   Providers, Header, Modal, 상품/게시글 카드, 폼, 댓글 등 UI
  hooks/
    useArticles.js              게시글·댓글 React Query 훅
    useProducts.js              상품·좋아요·상품 댓글·이미지 업로드 훅
    useUser.js                  GET /users/me 훅
  lib/
    api.js                      axios 인스턴스 + interceptors (Bearer 토큰 자동 첨부, 에러 변환)
    queryClient.js              QueryClient 기본 옵션 (staleTime, gcTime, retry)
    queryKeys.js                React Query 키 모음
    articles.js / products.js / comments.js / users.js   API 함수
    auth.js                     accessToken·사용자 정보 저장/조회
    format.js                   날짜·가격·닉네임·이미지 fallback 유틸
public/images/                  로고, 소셜 로그인 버튼, 기본 상품·게시글 이미지, 기본 아바타
```
