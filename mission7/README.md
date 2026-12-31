# 판다마켓 스프린트 미션 7

Next.js App Router로 만든 자유게시판입니다.

## 실행

1. 미션 6 백엔드의 PostgreSQL 마이그레이션과 서버 실행을 완료합니다.
2. 백엔드 주소가 기본값인 http://127.0.0.1:3002 와 다르면 프로젝트 루트의 `.env.local`에 `ARTICLES_API_URL`을 설정합니다.
3. `npm ci`와 `npm run dev`를 실행합니다.
4. http://localhost:3000/articles 에 접속합니다.

목록과 베스트 게시글은 미션 6의 GET /articles API를 사용합니다. 베스트는 최신 3개를 따로 요청합니다. 미션 6 API는 제목과 내용을 함께 검색하므로, 검색 화면은 제목이 일치하는 결과를 골라 페이지를 나눕니다.

## 배포 주소

- [미션 7 자유게시판](https://pandamarket-mission7.onrender.com/articles)
- [미션 7 중고마켓](https://pandamarket-mission7.onrender.com/items)
- [미션 6 배포 API 상태](https://pandamarket-mission7-api.onrender.com/health)
