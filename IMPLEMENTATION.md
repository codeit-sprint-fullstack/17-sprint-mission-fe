# 구현 설명

## 화면 구성

App Router의 /articles와 /는 같은 목록을 사용합니다. /articles/new와 /articles/[id]/edit은 ArticleEditor를 공유합니다. 등록과 수정이 끝나면 해당 게시글 상세 화면으로 이동합니다. 베스트 영역은 화면 폭 1280px 이상에서 최대 3개, 768px 이상에서 2개, 작은 화면에서 1개를 표시합니다.

## 요청 흐름

components/board.jsx에서 lib/api.js를 통해 Next.js의 /api/articles로 요청합니다. Route Handler에서 빈 입력과 길이를 검사하고 저장 방식을 선택합니다.

- MISSION6_API_URL이 있으면 lib/mission-api.js가 미션 6 서버로 HTTP 요청을 보냅니다. 연결 실패 시 오류를 표시합니다.
- 설정이 없으면 lib/store.js에서 .data/board.json에 저장합니다. 이 파일은 Git에 포함하지 않습니다.

| 동작 | 미션 6 요청 |
| --- | --- |
| 최신 글과 베스트 글 | GET /articles?orderBy=recent&offset=0&limit=10 또는 limit=3 |
| 등록 | POST /articles |
| 상세, 수정, 삭제 | GET, PATCH, DELETE /articles/:id |
| 댓글 목록과 등록 | GET, POST /articles/:id/comments |
| 댓글 수정과 삭제 | PATCH, DELETE /comments/:commentId |

미션 6의 검색은 본문도 포함합니다. 검색 결과에서 제목이 일치하는 글만 골라 페이지를 나눕니다. 좋아요순은 게시글 ID로 만든 예시 값을 기준으로 정렬합니다. 이 두 동작은 일치하는 데이터를 모두 읽으므로 데이터가 많은 서비스에서는 서버에서 필터와 정렬을 지원하는 편이 좋습니다.

댓글은 다음 커서가 없을 때까지 조회합니다. 댓글 변경 전에는 해당 글에 속한 댓글인지 확인합니다. 사용자 인증과 작성자 권한 검사는 범위에 포함하지 않았습니다.
