# 판다마켓 (Next.js)

스프린트 미션 7 — React(CRA) 프로젝트를 Next.js(App Router)로 옮기고 자유게시판을 추가했습니다.

## 실행

```bash
npm install
npm run dev     # 개발 서버: http://localhost:3000
npm run build   # 배포용 빌드
npm start       # 빌드한 결과 실행
npm run lint
```

## 환경 변수

`.env.example` 을 복사해 `.env` 를 만듭니다.

| 이름 | 설명 |
| --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | 백엔드 주소 (예: `http://localhost:3100`). **비워 두면 목데이터로 동작합니다.** |

목데이터는 `src/api/mock/` 에 있고, 브라우저 localStorage 에 저장되어 새로고침해도 유지됩니다.
초기화하려면 개발자 도구에서 `localStorage.removeItem('panda-market-mock-db')` 를 실행하세요.

## 페이지

| 주소 | 화면 |
| --- | --- |
| `/` | 랜딩 페이지 |
| `/login`, `/signup` | 로그인 / 회원가입 |
| `/items`, `/registration` | 중고마켓 목록 / 상품 등록 |
| `/boards` | 자유게시판 목록 (베스트 게시글, 검색, 정렬) |
| `/boards/new` | 게시글 쓰기 |
| `/boards/[id]` | 게시글 상세 + 댓글 |
| `/boards/[id]/edit` | 게시글 수정 |

## 폴더 구조

```
src/
  app/          # Next.js 라우트 (주소 = 폴더 이름). (main) 은 헤더 있는 페이지, (auth) 는 헤더 없는 페이지
  views/        # 실제 화면 컴포넌트
  components/   # 여러 화면이 같이 쓰는 컴포넌트
  api/          # 서버 요청 함수 (+ mock/ 목데이터)
  utils/, hooks/, styles/, lib/
```

## 배포 (Vercel)

1. GitHub 에 push 합니다.
2. [vercel.com](https://vercel.com) → **Add New Project** → 이 저장소를 고릅니다. (Framework: Next.js 자동 인식)
3. **Environment Variables** 에 `NEXT_PUBLIC_API_BASE_URL` 을 넣습니다. 비워 두면 목데이터로 배포됩니다.
4. **Deploy** 를 누릅니다.

> `NEXT_PUBLIC_` 변수는 빌드할 때 코드에 들어가므로, 값을 바꾸면 다시 배포해야 합니다.
> 실제 백엔드를 연결하면 백엔드의 CORS 설정에 배포 주소를 추가해야 합니다.
