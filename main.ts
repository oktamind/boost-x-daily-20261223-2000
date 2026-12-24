// Boost entry validator for the 23 December daily round.
// The grader runs this file with Node's type stripping, no packages.
// Input : POSTS.json sitting in MAKEFUN_BOT_DIR (fallback /bot).
// Output: the identical bytes placed in MAKEFUN_OUTPUT_DIR (fallback /output).
// A malformed list stops the run loudly instead of scoring zero silently.
// Engagement after entry decides the score; fresh views break an exact tie.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(botDir, "POSTS.json");
const targetPath = join(outDir, "POSTS.json");

type PostList = { posts: unknown };

function fail(reason: string): never {
  throw new Error(`POSTS.json rejected: ${reason}`);
}

const rawText = readFileSync(sourcePath, "utf8");
let parsed: PostList;
try {
  parsed = JSON.parse(rawText) as PostList;
} catch {
  fail("file is not valid JSON");
}

if (!Array.isArray(parsed.posts)) fail("posts must be an array");
const urls = parsed.posts;
if (urls.length < 1 || urls.length > 4) fail("need between 1 and 4 posts");

const statusPattern = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d+)$/;
const seenIds = new Set<string>();
let onlyHandle: string | null = null;

for (const entry of urls) {
  if (typeof entry !== "string") fail("every post must be a URL string");
  const match = statusPattern.exec(entry);
  if (!match) fail(`not an x.com status URL: ${entry}`);
  const [, handle, statusId] = match;
  if (handle.toLowerCase() === "makefunai") fail("posts must not be makefunai's own");
  if (onlyHandle === null) onlyHandle = handle.toLowerCase();
  if (handle.toLowerCase() !== onlyHandle) fail("all posts must share one account");
  if (seenIds.has(statusId)) fail(`duplicate status id ${statusId}`);
  seenIds.add(statusId);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(sourcePath, targetPath);
console.log(`validated ${urls.length} post(s) from @${onlyHandle}; copied POSTS.json`);
