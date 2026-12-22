// Entry for make.fun bounty boost-x-daily-20261222-2000
// ("Boost make.fun's newest posts on X").
// The entry itself is the list of X post addresses in POSTS.json,
// filled in once the posts are published. This program copies that
// file into the output directory byte for byte and does nothing else:
// the house reads POSTS.json from the repository and the posts from X,
// so the copy must be identical on every run.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const source = join(botDir, "POSTS.json");
const destination = join(outputDir, "POSTS.json");

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(source, destination);
} catch (error) {
  console.error(`failed to copy POSTS.json: ${String(error)}`);
  process.exit(1);
}
