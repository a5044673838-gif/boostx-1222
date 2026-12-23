import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "POSTS.json");
const outputDir = "/output";
const targetPath = join(outputDir, "POSTS.json");
const expectedPrefix = "https://x.com/ibx1112599/status/";

function loadPosts(): string[] {
  const raw = readFileSync(sourcePath, "utf8");
  const parsed: unknown = JSON.parse(raw);
  if (typeof parsed !== "object" || parsed === null || !("posts" in parsed)) {
    throw new Error("POSTS.json must be an object with a posts field");
  }
  const posts = (parsed as { posts: unknown }).posts;
  if (!Array.isArray(posts)) {
    throw new Error("posts must be an array");
  }
  return posts.map((entry, index) => {
    if (typeof entry !== "string") {
      throw new Error(`posts[${index}] is not a string`);
    }
    return entry;
  });
}

function checkPosts(posts: string[]): void {
  if (posts.length !== 4) {
    throw new Error(`expected exactly 4 posts, found ${posts.length}`);
  }
  const seen = new Set<string>();
  for (const [index, link] of posts.entries()) {
    if (!link.startsWith(expectedPrefix)) {
      throw new Error(`posts[${index}] does not start with ${expectedPrefix}`);
    }
    const id = link.slice(expectedPrefix.length);
    if (!/^\d+$/.test(id)) {
      throw new Error(`posts[${index}] has a non-numeric status id`);
    }
    if (seen.has(link)) {
      throw new Error(`posts[${index}] duplicates an earlier entry`);
    }
    seen.add(link);
  }
}

const posts = loadPosts();
checkPosts(posts);
mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, targetPath);
console.log(`boostx-1222 done: ${posts.length} distinct quote-post links checked, POSTS.json mirrored byte-for-byte to ${targetPath}`);
