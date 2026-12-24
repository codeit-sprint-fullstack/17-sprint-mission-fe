import "server-only";

const uuid = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const likes = (item) => ({
  ...item,
  likeCount: parseInt(item.id.slice(0, 6), 16) % 100,
});

async function listArticles(call, query) {
  const size = Math.min(
    100,
    Math.max(1, parseInt(query.get("pageSize")) || 10),
  );
  const offset = (Math.max(1, parseInt(query.get("page")) || 1) - 1) * size;
  const keyword = (query.get("keyword") || "").trim().toLowerCase();
  const byLikes = query.get("orderBy") === "like";
  // 미션 6은 본문도 검색하므로 제목 조건과 임의 좋아요 정렬은 페이지 분할 전에 적용한다.
  const collect = !!keyword || byLikes;
  const rows = [];
  do {
    const params = new URLSearchParams({
      keyword,
      orderBy: "recent",
      limit: String(collect ? 100 : size),
      offset: String(collect ? rows.length : offset),
    });
    const response = await call("/articles?" + params);
    if (!response.ok) return response;
    const { list, totalCount } = await response.json();
    if (!collect) return Response.json({ list: list.map(likes), totalCount });
    rows.push(...list);
    if (!list.length || rows.length >= totalCount) break;
  } while (true);
  const filtered = rows
    .filter((row) => row.title.toLowerCase().includes(keyword))
    .map(likes);
  if (byLikes) filtered.sort((a, b) => b.likeCount - a.likeCount);
  return Response.json({
    list: filtered.slice(offset, offset + size),
    totalCount: filtered.length,
  });
}

export async function missionApi(request, segments, body) {
  const [id, collection, comment] = segments;
  const { method } = request;
  const missing = () =>
    Response.json({ message: "존재하지 않는 주소입니다." }, { status: 404 });
  if ((id && !uuid.test(id)) || (comment && !uuid.test(comment)))
    return missing();
  const call = (path, verb = "GET") =>
    fetch(process.env.MISSION6_API_URL.replace(/\/$/, "") + path, {
      method: verb,
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
      ...(verb === "POST" || verb === "PATCH"
        ? {
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
          }
        : {}),
    });
  try {
    if (!id && method === "GET")
      return await listArticles(call, new URL(request.url).searchParams);
    if (!collection) {
      if (
        !id ? method !== "POST" : !["GET", "PATCH", "DELETE"].includes(method)
      )
        return missing();
      const response = await call(id ? "/articles/" + id : "/articles", method);
      if (!response.ok || method === "DELETE") return response;
      return Response.json(likes(await response.json()), {
        status: response.status,
      });
    }
    const path = "/articles/" + id + "/comments";
    if (!comment && method === "POST") return await call(path, method);
    if (comment ? !["PATCH", "DELETE"].includes(method) : method !== "GET")
      return missing();
    const list = [];
    let cursor = "";
    do {
      const response = await call(
        path +
          "?limit=100" +
          (cursor ? "&cursor=" + encodeURIComponent(cursor) : ""),
      );
      if (!response.ok) return response;
      const data = await response.json();
      if (comment && data.list.some((row) => row.id === comment))
        return await call("/comments/" + comment, method);
      list.push(...data.list);
      cursor = data.nextCursor;
    } while (cursor);
    return comment ? missing() : Response.json({ list });
  } catch {
    return Response.json(
      { message: "미션 6 서버 연결을 확인해 주세요." },
      { status: 502 },
    );
  }
}
