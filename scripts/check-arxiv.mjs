import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const file = resolve(process.cwd(), "assets", "data", "arxiv.json");
const data = JSON.parse(readFileSync(file, "utf8"));
if (!Array.isArray(data.items)) throw new Error("arxiv.json items is not an array");
if (!Array.isArray(data.categories) || data.categories.length < 2) {
  throw new Error("unexpected arXiv categories");
}
if (!data.categories.every((category) => /^cs\.[A-Z]{2}$/.test(category))) {
  throw new Error("arXiv categories must use cs.xx identifiers");
}
if (!data.items.every((item) => item.id && item.title && item.url && item.published)) {
  throw new Error("arxiv.json contains an invalid item");
}
console.log(`checked ${data.items.length} arXiv entries: OK`);
