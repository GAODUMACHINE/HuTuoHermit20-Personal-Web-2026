import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const file = resolve(process.cwd(), "assets", "data", "arxiv.json");
const data = JSON.parse(readFileSync(file, "utf8"));
if (!Array.isArray(data.items)) throw new Error("arxiv.json items is not an array");
if (data.categories.join(",") !== "cs.AI,cs.RO") throw new Error("unexpected arXiv categories");
if (!data.items.every((item) => item.id && item.title && item.url && item.published)) {
  throw new Error("arxiv.json contains an invalid item");
}
console.log(`checked ${data.items.length} arXiv entries: OK`);
