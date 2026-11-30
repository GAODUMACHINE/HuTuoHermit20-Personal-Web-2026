import { createHash } from "node:crypto";
import { appendFileSync, readdirSync, readFileSync, statSync } from "node:fs";
import { relative, resolve, sep } from "node:path";

const root = resolve(process.cwd());
const auditDir = resolve(root, ".agent-audit");
const logPath = resolve(auditDir, "file_ops.jsonl");
const timestamp = new Date().toISOString();
const sessionId = "root-20261130";
const skip = new Set([".agent-audit", ".taste-skill", "node_modules", "dist"]);

function assertInside(target) {
  const normalized = resolve(target);
  if (normalized !== root && !normalized.startsWith(`${root}${sep}`)) {
    throw new Error(`outside workspace: ${normalized}`);
  }
  return normalized;
}

function hashFile(filepath) {
  return createHash("sha256").update(readFileSync(filepath)).digest("hex");
}

function walk(dir) {
  const results = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (skip.has(entry.name)) continue;
    const filepath = assertInside(resolve(dir, entry.name));
    if (entry.isDirectory()) {
      results.push(...walk(filepath));
    } else if (entry.isFile()) {
      results.push(filepath);
    }
  }
  return results;
}

assertInside(logPath);

for (const filepath of walk(root).sort()) {
  const entry = {
    timestamp,
    session_id: sessionId,
    operation: "create",
    absolute_path: filepath,
    workspace_relative_path: relative(root, filepath).replaceAll("\\", "/"),
    purpose: "final-artifact-inventory",
    tool: "node-script",
    result: "success",
    error: null,
    hash_before: null,
    hash_after: hashFile(filepath)
  };
  appendFileSync(logPath, `${JSON.stringify(entry)}\n`, "utf8");
}

console.log(`audited ${statSync(logPath).size} bytes in ${logPath}`);
