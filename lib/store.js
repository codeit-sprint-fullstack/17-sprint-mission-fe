import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import { articlesMockData, articleCommentsMockData } from "./mock";

const location = path.join(process.cwd(), ".data", "board.json");
let queue = Promise.resolve();

// 모든 읽기와 쓰기를 순서대로 처리하여 동시에 등록해도 데이터를 잃지 않습니다.
export function withStore(operation) {
  const task = queue.then(async () => {
    let data;
    try {
      data = JSON.parse(await fs.readFile(location, "utf8"));
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
      data = structuredClone({
        articles: articlesMockData,
        comments: articleCommentsMockData,
      });
    }
    const result = await operation(data);
    await fs.mkdir(path.dirname(location), { recursive: true });
    await fs.writeFile(location, JSON.stringify(data, null, 2));
    return result;
  });
  queue = task.catch(() => {});
  return task;
}
