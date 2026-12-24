import assert from "node:assert/strict";
import { createServer } from "node:http";
import { once } from "node:events";
import next from "next";

const port = Number(process.env.TEST_PORT || 3107);
const app = process.env.TEST_PORT ? null : next({dev:false});
let server;
if (app) {
  await app.prepare();
  server = createServer(app.getRequestHandler());
  server.listen(port, "127.0.0.1");
  await once(server, "listening");
}
const base = `http://127.0.0.1:${port}`;
const created = [];
async function request(path, method = "GET", body) {
  const response = await fetch(`${base}/api/articles${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const data = response.status === 204 ? null : await response.json();
  return { status: response.status, data };
}
try {
  for (const path of [
    "/articles",
    "/articles/new",
    "/articles/1",
    "/articles/1/edit",
  ])
    assert.equal((await fetch(base + path)).status, 200);
  const recent = (await request("?pageSize=3&orderBy=recent")).data;
  assert.equal(recent.list.length, Math.min(3, recent.totalCount));
  assert.equal(
    (await request("", "POST", { title: " ", content: "내용" })).status,
    400,
  );
  const tag = `동작확인-${Date.now()}`;
  for (let i = 0; i < 2; i++) {
    const response = await request("", "POST", {
      title: `${tag}-${i}`,
      content: "제목에 없는검색어",
    });
    assert.equal(response.status, 201);
    created.push(response.data.id);
  }
  const id = created[0];
  assert.equal(
    (await request("?pageSize=3&orderBy=recent")).data.list[0].id,
    created[1],
  );
  assert.equal(
    (await request("?pageSize=1&page=2&keyword=" + encodeURIComponent(tag)))
      .data.list[0].id,
    id,
  );
  assert.equal((await request(`/${id}`)).data.title, `${tag}-0`);
  assert.equal(
    (await request(`?keyword=${encodeURIComponent(tag)}`)).data.list.length,
    2,
  );
  assert.equal(
    (await request(`?keyword=${encodeURIComponent("제목에 없는검색어")}`)).data
      .list.length,
    0,
  );
  assert.equal(
    (
      await request(`/${id}`, "PATCH", {
        title: `${tag}-수정`,
        content: "수정한 본문",
      })
    ).data.content,
    "수정한 본문",
  );
  const comment = await request(`/${id}/comments`, "POST", {
    content: "새 댓글",
  });
  assert.equal(comment.status, 201);
  assert.equal(
    (await request(`/${id}/comments`)).data.list[0].content,
    "새 댓글",
  );
  assert.equal(
    (
      await request(`/${id}/comments/${comment.data.id}`, "PATCH", {
        content: "수정한 댓글",
      })
    ).data.content,
    "수정한 댓글",
  );
  assert.equal(
    (await request(`/${id}/comments/${comment.data.id}`, "DELETE")).status,
    204,
  );
  assert.equal((await request(`/${id}/comments`)).data.list.length, 0);
  assert.equal(
    (await request(`/${id}/comments`, "POST", { content: " " })).status,
    400,
  );
  await request(`/${id}/comments`, "POST", { content: "글 삭제 시 함께 삭제" });
  assert.equal((await request(`/${id}`, "DELETE")).status, 204);
  assert.equal((await request(`/${id}`)).status, 404);
  assert.equal((await request(`/${id}/comments`)).status, 404);
  console.log(
    "PASS: 화면 4개 응답, 최신 3개, 제목 검색, 게시글 CRUD, 댓글 CRUD, 빈 입력 검증, 삭제 후 404",
  );
} finally {
  for (const id of created) await request(`/${id}`, "DELETE").catch(() => {});
  server?.close();
  await app?.close();
}
