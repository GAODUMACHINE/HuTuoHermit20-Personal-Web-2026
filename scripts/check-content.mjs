import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const file = resolve(process.cwd(), "assets", "data", "content.json");
const data = JSON.parse(readFileSync(file, "utf8"));
const requiredBoards = [
  "research-daily",
  "opensource",
  "journeys",
  "tech-guides",
  "essays",
  "constitution",
  "achievements",
  "timeline"
];
const failures = [];

for (const board of requiredBoards) {
  const items = data.boards?.[board];
  if (!Array.isArray(items)) {
    failures.push(`${board}: missing array`);
    continue;
  }
  for (const [index, item] of items.entries()) {
    const label = `${board}[${index}]`;
    if (!item.id || !item.title) failures.push(`${label}: id and title are required`);
    if (!item.publishedAt || Number.isNaN(Date.parse(item.publishedAt))) {
      failures.push(`${label}: valid publishedAt is required`);
    }
    if (!item.location) failures.push(`${label}: province-level location is required`);
    if (!item.summary && !item.explanation && !Array.isArray(item.body)) {
      failures.push(`${label}: one readable content field is required`);
    }
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
} else {
  const count = requiredBoards.reduce((total, board) => total + data.boards[board].length, 0);
  console.log(`checked ${count} content items across ${requiredBoards.length} boards: OK`);
}
