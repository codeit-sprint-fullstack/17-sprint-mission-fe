# 판다마켓 자유게시판 | 미션 7

저장소 루트에서 다음 명령으로 실행합니다. Node.js 20.9 이상이 필요합니다.

```sh
npm ci
npm run dev
```

http://localhost:3000/articles 에서 최신 게시글과 베스트 게시글을 확인할 수 있습니다. 기본 설정은 별도 서버 없이 실행하는 모드입니다.

## 미션 6 API 연결

1. PostgreSQL과 연결한 미션 6 Express 서버를 실행합니다.
2. .env.local에 `MISSION6_API_URL=http://127.0.0.1:3001`을 입력합니다. 실제 서버 포트가 다르면 숫자를 변경합니다.
3. Next.js를 다시 실행합니다. 서버 주소를 지우고 재시작하면 로컬 연습용 데이터로 돌아갑니다.

## 확인 방법

- 제목 일부를 검색하고 정렬 순서를 바꿉니다. 베스트 영역은 최신 글을 최대 세 개 보여 줍니다.
- 글쓰기에서 제목과 본문을 채우고 등록합니다. 상세 화면에서 댓글을 추가하고 더보기 메뉴로 글과 댓글을 수정하거나 삭제합니다.
- 로그인과 중고마켓은 화면 표시만 구현했습니다. 이미지, 작성자, 좋아요는 예시 값입니다.

```sh
npm run lint
npm run build
node scripts/check-api.mjs
```

마지막 명령은 3107 포트에 임시 서버를 실행합니다. 연결된 데이터베이스에 테스트 글과 댓글을 만들고 정리하므로 개발용 DB를 사용하세요.

[구현 설명](IMPLEMENTATION.md) · [디자인 자산](ASSETS.md) · [기본 프로젝트](https://github.com/seoyong-lee/codeit-fullstack-panda-market-articles)
