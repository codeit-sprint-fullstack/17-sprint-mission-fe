import { missionApi } from "@/lib/mission-api";
import { withStore } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const writer = { id: 1, nickname: "총명한판다", image: null };
const fail = (message, status = 400) => Response.json({ message }, { status });

async function handle(request, context) {
  const { segments = [] } = await context.params;
  const [articleId, collection, commentId] = segments;
  if (segments.length > 3 || (collection && collection !== "comments"))
    return fail("존재하지 않는 주소입니다.", 404);
  const method = request.method;
  let body = {};
  if (method === "POST" || method === "PATCH") {
    try {
      body = await request.json();
    } catch {
      return fail("올바른 JSON 형식이 필요합니다.");
    }
    if (typeof body.content !== "string" || !body.content.trim())
      return fail("내용을 입력해주세요.");
    if (!collection && (typeof body.title !== "string" || !body.title.trim()))
      return fail("제목을 입력해주세요.");
    if (body.content.length > 10000 || (!collection && body.title.length > 200))
      return fail("제목은 200자, 내용은 10,000자까지 입력할 수 있습니다.");
  }
  if (process.env.MISSION6_API_URL) return missionApi(request, segments, body);
  return withStore((data) => {
    const now = new Date().toISOString();
    const query = new URL(request.url).searchParams;
    if (!articleId) {
      if (method === "GET") {
        const keyword = (query.get("keyword") || "").toLocaleLowerCase();
        const page = Math.max(1, Number(query.get("page")) || 1);
        const pageSize = Math.min(
          100,
          Math.max(1, Number(query.get("pageSize")) || 10),
        );
        const list = data.articles.filter((article) =>
          article.title.toLocaleLowerCase().includes(keyword),
        );
        list.sort(
          query.get("orderBy") === "like"
            ? (a, b) => b.likeCount - a.likeCount
            : (a, b) => b.createdAt.localeCompare(a.createdAt) || b.id - a.id,
        );
        return Response.json({
          totalCount: list.length,
          list: list.slice((page - 1) * pageSize, page * pageSize),
        });
      }
      if (method === "POST") {
        const article = {
          id: Math.max(0, ...data.articles.map((a) => a.id)) + 1,
          title: body.title.trim(),
          content: body.content.trim(),
          image: null,
          likeCount: 0,
          writer,
          createdAt: now,
          updatedAt: now,
        };
        data.articles.push(article);
        return Response.json(article, { status: 201 });
      }
      return fail("지원하지 않는 요청입니다.", 405);
    }
    const article = data.articles.find((item) => item.id === Number(articleId));
    if (!article) return fail("게시글을 찾을 수 없습니다.", 404);
    if (collection) {
      const comments = (data.comments[articleId] ??= []);
      if (!commentId) {
        if (method === "GET")
          return Response.json({ list: comments, nextCursor: null });
        if (method === "POST") {
          const comment = {
            id: Math.max(
              Date.now(),
              ...Object.values(data.comments)
                .flat()
                .map((c) => c.id + 1),
            ),
            content: body.content.trim(),
            writer,
            createdAt: now,
            updatedAt: now,
          };
          comments.unshift(comment);
          return Response.json(comment, { status: 201 });
        }
      } else {
        const index = comments.findIndex(
          (item) => item.id === Number(commentId),
        );
        if (index < 0) return fail("댓글을 찾을 수 없습니다.", 404);
        if (method === "PATCH") {
          Object.assign(comments[index], {
            content: body.content.trim(),
            updatedAt: now,
          });
          return Response.json(comments[index]);
        }
        if (method === "DELETE") {
          comments.splice(index, 1);
          return new Response(null, { status: 204 });
        }
      }
    } else {
      if (method === "GET") return Response.json(article);
      if (method === "PATCH") {
        Object.assign(article, {
          title: body.title.trim(),
          content: body.content.trim(),
          updatedAt: now,
        });
        return Response.json(article);
      }
      if (method === "DELETE") {
        data.articles = data.articles.filter((item) => item.id !== article.id);
        delete data.comments[articleId];
        return new Response(null, { status: 204 });
      }
    }
    return fail("지원하지 않는 요청입니다.", 405);
  });
}

async function safely(request, context) {
  try {
    return await handle(request, context);
  } catch (error) {
    console.error(error);
    return fail("처리하지 못했습니다. 잠시 후 다시 시도해주세요.", 500);
  }
}
export { safely as GET, safely as POST, safely as PATCH, safely as DELETE };
