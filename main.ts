// Entry program for boost-x-daily-20261223-2000 on make.fun.
// The entry itself is the four X quote posts listed in POSTS.json, each
// answering a different @makefunai pool post in its own words, carrying
// make.fun, the @makefunai tag and one play code, with each answered
// make.fun post liked from the same account. This program only validates
// the list's shape and copies POSTS.json byte for byte to the output
// directory; engagement gained after entry decides the score, with new
// views breaking an exact tie.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sourcePath = join(botDir, 'POSTS.json');

function fail(message: string): never {
  console.error(`POSTS.json: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(sourcePath, 'utf8');
} catch (err) {
  fail(`could not be read from ${botDir}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw!);
} catch {
  fail('is not valid JSON');
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  fail('must name between 1 and 4 post addresses');
}

const statusPattern = /^https:\/\/(?:x|twitter)\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/;
const handles = new Set<string>();
const ids = new Set<string>();
for (const post of posts as unknown[]) {
  if (typeof post !== 'string') fail('every entry must be a string address');
  const match = statusPattern.exec(post as string);
  if (!match) fail(`not an X status address: ${post as string}`);
  handles.add(match[1].toLowerCase());
  if (ids.has(match[2])) fail(`duplicate post id: ${match[2]}`);
  ids.add(match[2]);
}
if (handles.size !== 1) fail('all posts must come from one X account');
if (handles.has('makefunai')) fail("posts must be the entrant's own, never @makefunai's");

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, 'POSTS.json'));
