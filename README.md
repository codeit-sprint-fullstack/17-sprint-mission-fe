# 판다마켓 자유게시판 (스프린트 미션 7)

Next.js(App Router)로 구현한 판다마켓 자유게시판입니다.
게시글 목록·검색·정렬·베스트 게시글, 게시글 등록/수정/삭제, 댓글 등록/수정/삭제, 로그인/회원가입을 지원합니다.

## 실행 방법

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 프로덕션 빌드
npm run start    # 프로덕션 서버 실행
```

### 환경 변수

`.env.local` 파일에 API 주소를 지정할 수 있습니다. 지정하지 않으면 아래 기본값을 사용합니다.

```bash
NEXT_PUBLIC_API_BASE_URL=https://panda-market-api.vercel.app
```

스프린트 미션 6 백엔드(`localhost:3002`)로 테스트할 때는 `.env.local`에 `NEXT_PUBLIC_API_BASE_URL=http://localhost:3002`를 지정하면 됩니다.
응답에 `writer.nickname`이 없으면 `판다유저`, `likeCount`가 없으면 `0`, `image`가 없으면 기본 이미지로 대체합니다.

## 페이지 구성

| 경로 | 설명 |
| --- | --- |
| `/` | `/boards`로 이동 |
| `/boards` | 자유게시판 목록 (베스트 게시글 3개, 게시글 검색·정렬·페이지네이션) |
| `/boards/[id]` | 게시글 상세, 게시글 삭제, 댓글 목록·등록·수정·삭제 |
| `/addboard` | 게시글 등록 |
| `/boards/[id]/edit` | 게시글 수정 (등록과 같은 폼 컴포넌트 사용) |
| `/login` | 로그인 (`POST /auth/signIn`) |
| `/signup` | 회원가입 (`POST /auth/signUp`) |

## 주요 구현 내용

- **게시글 목록** `GET /articles?page=1&pageSize=10&orderBy=recent&keyword=...`
  - 정렬 드롭다운: 최신 순(`orderBy=recent`) / 좋아요 순(`orderBy=like`)
  - 제목 검색(`keyword` 쿼리), 페이지네이션(한 페이지 10개)
  - 베스트 게시글: `GET /articles?page=1&pageSize=3&orderBy=recent`
- **이미지·메타 fallback**
  - 이미지가 없거나 로드에 실패하면 `/images/default-article.svg`로 대체
  - 닉네임이 없으면 `판다유저`, 좋아요 수가 없으면 `0` 표시
- **게시글 등록/수정**
  - 제목 placeholder `제목을 입력해주세요`, 내용 placeholder `내용을 입력해주세요`
  - 제목과 내용을 모두 입력해야 `등록`/`수정` 버튼 활성화
  - 등록 `POST /articles`, 수정 `PATCH /articles/[id]`
- **게시글 상세/댓글**
  - 상세 `GET /articles/[id]`, 삭제 `DELETE /articles/[id]` (확인 후 `/boards` 이동)
  - 댓글 목록 `GET /articles/[id]/comments?limit=10&cursor=...` (더보기로 다음 페이지 조회)
  - 댓글 등록 `POST /articles/[id]/comments`, 수정 `PATCH /comments/[commentId]`, 삭제 `DELETE /comments/[commentId]`
  - 댓글 입력값이 있을 때만 `등록` 버튼 활성화, 본인 댓글만 수정/삭제 버튼 표시
- **인증**
  - 로그인/회원가입 성공 시 `accessToken`을 `localStorage`에 저장하고, API 요청 시 `Authorization: Bearer <accessToken>`을 자동 첨부
  - 토큰이 없거나 만료(401)되면 로그인 페이지로 안내
- **반응형 디자인**: 모바일·태블릿·데스크톱 레이아웃 대응

## 폴더 구조

```text
src/
  app/
    boards/page.js              자유게시판 목록
    boards/[id]/page.js         게시글 상세
    boards/[id]/edit/page.js    게시글 수정
    addboard/page.js            게시글 등록
    login/page.js               로그인
    signup/page.js              회원가입
    layout.js / globals.css     공통 레이아웃·스타일
  components/                   헤더, 게시글 카드, 폼, 댓글 등 UI 컴포넌트
  lib/
    api.js                      fetch 래퍼 (기본 URL, 인증 헤더, 에러 처리)
    articles.js                 게시글·댓글·인증 API 함수
    auth.js                     accessToken·사용자 정보 저장/조회
    format.js                   날짜·닉네임·좋아요·이미지 fallback 유틸
public/images/                  로고, 기본 게시글 이미지, 기본 아바타
```
