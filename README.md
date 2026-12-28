# 판다마켓

중고 거래 서비스 **판다마켓**의 프론트엔드입니다. 랜딩 페이지, 중고마켓, 상품 등록, 자유게시판(목록·등록·수정·상세·댓글)을 Next.js로 구현했고 PC·태블릿·모바일 화면을 모두 지원합니다.
코드잇 스프린트 미션 7의 결과물입니다.

- 백엔드 저장소: https://github.com/subin1015/17-sprint-mission-be
- 백엔드 배포 주소: https://panda-market-api-subin.onrender.com

> 백엔드는 무료 인스턴스라서 한동안 쓰지 않으면 잠들고, 첫 요청은 50초쯤 걸릴 수 있습니다.

## 사용 기술

| 구분 | 내용 |
| --- | --- |
| 프레임워크 | Next.js 16 (App Router, JavaScript), React 19 |
| HTTP | `fetch` |
| 스타일 | CSS (컴포넌트·페이지별 CSS 파일, CSS 변수) |
| 폰트 | [Pretendard](https://github.com/orioncactus/pretendard) |
| 린트·포맷 | ESLint, Prettier |

## 실행 방법

Node.js가 필요합니다.

```bash
npm install
cp .env.example .env   # API 주소 설정 (NEXT_PUBLIC_BASE_URL)
npm run dev            # 개발 서버 (http://localhost:3001)
npm run build          # 빌드
npm run start          # 빌드 결과 실행
npm run lint           # 린트
npm run format         # Prettier로 코드 정리
```

`.env.example`의 `NEXT_PUBLIC_BASE_URL`은 배포된 백엔드 주소로 되어 있어 그대로 복사해서 쓰면 바로 동작합니다.
로컬 백엔드를 쓰려면 `.env`의 값을 `http://localhost:3000`으로 바꾸고 백엔드의 `CORS_ORIGINS`에 `http://localhost:3001`이 있어야 합니다.

`npm run dev`는 `--webpack` 모드로 실행합니다. Windows에서 기본(Turbopack) 개발 서버가 새 경로를 처음 열 때 `.next` 파일을 바꾸지 못해 500이 나는 일이 있었습니다.

## 페이지 구성

| 경로 | 설명 |
| --- | --- |
| `/` | 랜딩 페이지 |
| `/items` | 중고마켓 (판매 중인 상품 목록) |
| `/items/[id]` | 상품 상세 (빈 페이지) |
| `/registration` | 상품 등록 |
| `/boards` | 자유게시판 (베스트 게시글, 검색, 목록) |
| `/boards/new` | 게시글 등록 |
| `/boards/[id]` | 게시글 상세와 댓글 |
| `/boards/[id]/edit` | 게시글 수정 |

`/`를 뺀 나머지 페이지는 경로 그룹 `(main)`에 있어 헤더와 푸터를 공유하고, 랜딩 페이지(`/`)는 전용 헤더를 씁니다.

## 주요 기능

### 공통

- 상단 내비게이션 바는 스크롤해도 최상단에 고정되고, 현재 경로의 메뉴만 파란색(`#3692FF`)입니다. (`/boards`, `/items`에서만 활성이고 `/boards/1` 같은 하위 경로에서는 아닙니다.)
- 내용이 짧은 페이지에서도 푸터는 화면 맨 아래에 있습니다.
- 반응형 기준: 모바일 743px 이하 / 태블릿 744~1199px / PC 1200px 이상

### 자유게시판 (`/boards`)

- `GET /articles`로 게시글을 불러옵니다. 베스트 게시글은 `pageSize=3`으로 최신순 3개를 따로 요청합니다.
- 베스트 카드는 PC 3개 / 태블릿 2개 / 모바일 1개를 보여줍니다.
- 검색: 검색어를 입력하고 Enter를 누르면 주소가 `?keyword=`로 바뀌고 서버에서 다시 불러옵니다. 서버의 `keyword`는 제목과 내용을 함께 찾으므로, 검색할 때는 100개(서버 상한)를 받아 제목에 검색어가 포함된 글만 남기고 앞의 10개를 보여줍니다. 제목 일치 글이 100개를 넘게 밀리면 빠질 수 있어서, 근본적으로는 백엔드에 제목 검색 옵션이 필요합니다.
- 정렬: 최신순만 지원합니다. 모바일에서는 아이콘만 보입니다.
- 서버에 이미지, 닉네임, 좋아요 데이터가 없어서 모든 글에 기본 이미지, 닉네임 "총명한 판다", 좋아요 "9999+"를 임의로 보여줍니다.
- 글을 누르면 상세(`/boards/[id]`)로, "글쓰기"를 누르면 `/boards/new`로 이동합니다.
- 목록은 첫 페이지(10개)만 조회하고 페이지 이동은 없습니다.

### 게시글 등록·수정 (`/boards/new`, `/boards/[id]/edit`)

- 등록과 수정은 같은 폼(`ArticleForm`)을 씁니다. 수정 페이지는 서버에서 게시글을 불러와 기존 값을 채워 보여줍니다.
- 제목과 내용이 모두 비어 있지 않을 때(공백만 있는 값 제외)만 "등록" 버튼이 활성화됩니다.
- 등록은 `POST /articles`, 수정은 `PATCH /articles/:id`를 호출하고, 성공하면 해당 게시글의 상세로 이동합니다.
- 서버가 준 오류 메시지는 폼 아래에 보여줍니다. 없는 글이나 잘못된 id의 수정 페이지는 404입니다.

### 게시글 상세와 댓글 (`/boards/[id]`)

- 제목, 작성자, 날짜, 본문(줄바꿈 유지)을 보여줍니다. 제목 옆 ⋮ 메뉴에서 "수정하기"(수정 페이지로 이동)와 "삭제하기"(`DELETE /articles/:id` 후 목록으로 이동)를 선택합니다.
- 댓글 입력창에 내용이 있을 때만 "등록" 버튼이 활성화되고, `POST /articles/:id/comments`로 등록합니다.
- 댓글의 ⋮ 메뉴에서 수정(`PATCH /comments/:id`)과 삭제(`DELETE /comments/:id`)를 합니다. 수정은 입력창으로 바뀌고 "취소"와 "수정 완료"가 나옵니다.
- 댓글을 바꾼 뒤에는 `router.refresh()`로 서버에서 목록을 다시 불러옵니다. 댓글이 없으면 안내 화면이 나옵니다.
- 댓글 시간은 "N분 전", "N시간 전"처럼 보여줍니다. 댓글은 첫 페이지(10개)만 조회합니다.
- 서버에 작성자와 좋아요 데이터가 없어서 닉네임과 좋아요 수는 임의 값입니다. 삭제 확인창은 시안에 없어 만들지 않았습니다.

### 랜딩 페이지 (`/`)

- 기능 소개 섹션 3개는 데이터 배열과 컴포넌트 하나(`FeatureSection`)로 만들었습니다.
- 이미지는 1x/2x/3x 파일을 `srcSet`으로 연결했습니다.
- Google Tag Manager 스크립트가 `layout.js`에 들어 있습니다.

### 중고마켓 (`/items`)

- `GET /products`를 호출해 판매 중인 상품을 보여줍니다. 열 수는 PC 5열 / 태블릿 3열 / 모바일 2열입니다.
- 화면 크기에 따라 서버에 보내는 `pageSize`를 바꿉니다. (PC 10 / 태블릿 6 / 모바일 4)
- 검색(Enter), 최신순 정렬, 페이지네이션(5개씩 묶음), 불러오는 중·오류·검색 결과 없음 안내를 지원합니다.
- 모든 상품에 기본 이미지를 쓰고, 좋아요와 베스트 상품은 구현하지 않았습니다.

### 상품 등록 (`/registration`)

- 상품명, 상품 소개, 판매가격, 태그를 입력하고 "등록"을 누르면 `POST /products`로 등록한 뒤 해당 상품의 상세 페이지(`/items/[id]`)로 이동합니다.
- 태그는 Enter를 누르면 칩으로 쌓이고, 같은 태그는 한 번만 들어갑니다. 모든 값이 규칙을 통과하고 태그가 하나 이상일 때만 "등록" 버튼이 활성화됩니다.

| 필드 | 규칙 | 에러 메시지 |
| --- | --- | --- |
| 상품명 | 1자 이상 10자 이내 | 상품명을 입력해주세요 / 10자 이내로 입력해주세요 |
| 상품 소개 | 10자 이상 100자 이내 | 10자 이상 입력해주세요 / 100자 이내로 입력해주세요 |
| 판매가격 | 숫자 | 판매 가격을 입력해주세요 / 숫자로 입력해주세요 |
| 태그 | 5글자 이내 | 5글자 이내로 입력해주세요 |

## 커스텀 hook

| hook | 설명 |
| --- | --- |
| `useProducts` | `page`, `pageSize`, `keyword`로 상품을 요청하고 `products`, `totalCount`, `isLoading`, `error`를 반환합니다. 조건이 바뀌면 이전 요청을 취소합니다. |
| `useDeviceType` | 화면 너비로 `pc` / `tablet` / `mobile`을 반환합니다. 서버 렌더에서는 `pc`입니다. `pageSize`를 정하는 데 사용합니다. |
| `useProductForm` | 등록 폼의 값, 태그 목록, 에러, 버튼 활성 여부, 서버로 보낼 값과 입력·태그 핸들러를 반환합니다. |

## 폴더 구조

```text
.
├── package.json
├── .env.example               # 필요한 환경 변수 예시
├── next.config.mjs
└── src/
    ├── app/
    │   ├── layout.js          # 루트 레이아웃 (폰트, GTM)
    │   ├── globals.css        # 색상 변수, 리셋, 공통 스타일
    │   ├── icon.svg           # 파비콘
    │   ├── page.js            # 랜딩 페이지
    │   └── (main)/            # 헤더·푸터를 공유하는 경로 그룹
    │       ├── layout.js
    │       ├── boards/        # 목록, new, [id], [id]/edit
    │       ├── items/         # 목록, [id]
    │       └── registration/
    ├── components/
    │   ├── Header.jsx, LandingHeader.jsx, Footer.jsx, Logo.jsx
    │   ├── Field.jsx, FeatureSection.jsx
    │   ├── boards/            # 자유게시판 (카드, 목록 항목, 검색, 폼, 상세, 댓글, ⋮ 메뉴)
    │   └── products/          # 중고마켓 (목록, 카드, 정렬, 페이지네이션, 등록 폼)
    ├── lib/                   # API 호출 (articles, comments, products), 날짜 형식
    ├── hooks/                 # useProducts, useDeviceType, useProductForm
    ├── constants/
    │   └── landing.js         # 랜딩 이미지와 기능 소개 데이터
    └── assets/                # 로고, 아이콘, 기본 이미지, 랜딩 이미지
```

각 컴포넌트와 페이지는 같은 이름의 `.css` 파일을 가집니다.

## 구현하면서 신경 쓴 점

- 목록과 상세는 서버 컴포넌트에서 불러오고, 상태나 이벤트가 필요한 부분(검색창, 정렬, 폼, 댓글, ⋮ 메뉴)만 `'use client'`로 나눴습니다.
- 검색어를 상태가 아니라 주소(`searchParams`)에 둬서 새로고침해도 같은 결과가 나옵니다.
- 등록과 수정이 같은 폼 컴포넌트를 쓰도록 해서 수정 UI가 등록과 항상 같게 했습니다.
- 날짜는 `Intl.DateTimeFormat`에 시간대(`Asia/Seoul`)를 지정해, 서버와 브라우저의 시간대가 달라도 같은 날짜가 나오게 했습니다.
- 댓글 시간("N시간 전")은 서버 컴포넌트에서 계산해 넘겨, 브라우저에서 다시 계산할 때 생기는 서버 렌더 결과와의 차이를 막았습니다.
- Figma 시안의 PC·태블릿·모바일 수치(간격, 크기, 글자 크기)를 읽어 미디어쿼리로 옮기고, 실제 화면에서 같은 값을 측정해 비교했습니다. 시안의 구분선은 높이를 차지하지 않아 `border-bottom` 대신 안쪽 그림자(`box-shadow: inset`)로 그렸습니다.
- `next/image`가 붙이는 `width`·`height` 속성 때문에 모바일 로고가 늘어나서 `img { width: auto; height: auto }`를 전역으로 두었고, 이 규칙이 영향을 주는 아이콘은 클래스에서 크기를 다시 지정했습니다.
- 이전 React 코드를 옮기면서 `react-router`는 `next/link`와 `useRouter`로, `axios`는 `fetch`로 바꿨습니다. `useDeviceType`은 서버에 `window`가 없어서 `useSyncExternalStore`로 바꿨습니다.
- 이전 상품 정렬 드롭다운과 자유게시판 드롭다운의 CSS 클래스 이름이 같아 서로 덮어써서, 이전 쪽을 `product-sort`로 이름만 바꿔 분리했습니다.
- 랜딩 전용 클래스에는 `landing-` 접두사를 붙여 중고마켓 헤더와 겹치지 않게 했습니다.
