import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const categories = [
  "cs.AI",
  "cs.CL",
  "cs.CV",
  "cs.LG",
  "cs.RO",
  "cs.SE",
  "cs.HC",
  "cs.CR",
  "cs.NI",
  "cs.SY",
  "cs.IR",
  "cs.PL"
];
const dataPath = resolve(process.cwd(), "assets", "data", "arxiv.json");
const tempPath = `${dataPath}.tmp`;
const apiUrl = new URL("https://export.arxiv.org/api/query");
apiUrl.searchParams.set("search_query", categories.map((category) => `cat:${category}`).join(" OR "));
apiUrl.searchParams.set("start", "0");
apiUrl.searchParams.set("max_results", "240");
apiUrl.searchParams.set("sortBy", "submittedDate");
apiUrl.searchParams.set("sortOrder", "descending");

function clean(value = "") {
  return value
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/\s+/g, " ")
    .trim();
}

function field(entry, tag) {
  return clean(entry.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`))?.[1] || "");
}

function parseFeed(xml) {
  const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map((match) => {
    const entry = match[1];
    const idUrl = field(entry, "id");
    const arxivId = idUrl.replace(/^https?:\/\/arxiv\.org\/abs\//, "").replace(/v\d+$/, "");
    const authors = [...entry.matchAll(/<author>([\s\S]*?)<\/author>/g)]
      .map((author) => field(author[1], "name"))
      .filter(Boolean);
    const entryCategories = [...entry.matchAll(/<category\s+term="([^"]+)"/g)].map((item) => item[1]);
    const primaryCategory = entry.match(/<arxiv:primary_category\s+term="([^"]+)"/)?.[1] || entryCategories[0];
    const absLink = entry.match(/<link[^>]+rel="alternate"[^>]+href="([^"]+)"/)?.[1] || idUrl;

    return {
      id: arxivId,
      title: field(entry, "title"),
      abstract: field(entry, "summary"),
      authors,
      categories: [...new Set(entryCategories)],
      primaryCategory,
      published: field(entry, "published") || field(entry, "updated"),
      updated: field(entry, "updated"),
      url: absLink
    };
  });

  return entries.filter((entry) => entry.id && entry.title && entry.url);
}

async function fetchFeed() {
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await fetch(apiUrl, {
        headers: {
          "User-Agent": "hutuohermit20-site/0.1 (+https://hutuohermit20.top)",
          Accept: "application/atom+xml"
        },
        signal: AbortSignal.timeout(45000)
      });
      if (!response.ok) throw new Error(`arXiv API returned ${response.status}`);
      return await response.text();
    } catch (error) {
      lastError = error;
      if (attempt < 3) await new Promise((resolveDelay) => setTimeout(resolveDelay, attempt * 5000));
    }
  }
  throw lastError;
}

function loadExisting() {
  try {
    const data = JSON.parse(readFileSync(dataPath, "utf8"));
    return Array.isArray(data.items) ? data : { items: [] };
  } catch {
    return { items: [] };
  }
}

const xml = await fetchFeed();
const fetched = parseFeed(xml);
if (!fetched.length) throw new Error("arXiv response contained no entries");

const existing = loadExisting();
const byId = new Map();
for (const item of [...fetched, ...existing.items]) {
  if (!item?.id) continue;
  byId.set(item.id, item);
}

const items = [...byId.values()]
  .sort((a, b) => new Date(b.published) - new Date(a.published))
  .slice(0, 400);

const payload = {
  source: "arXiv API",
  sourceUrl: "https://info.arxiv.org/help/api/index.html",
  categories,
  fetchedAt: new Date().toISOString(),
  total: items.length,
  items
};

mkdirSync(resolve(process.cwd(), "assets", "data"), { recursive: true });
writeFileSync(tempPath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
renameSync(tempPath, dataPath);
console.log(`Wrote ${items.length} entries for ${categories.join(", ")} to ${dataPath}`);
