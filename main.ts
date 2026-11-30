// A working entry for a make.fun boost-posts bounty (Node 22, standard library only): it copies POSTS.json from the
// repository root to /output/POSTS.json and exits 0, which is all the program has to do. The entry is the posts
// themselves: posts of your own on X, all from one account, each quoting or replying directly to a different one of
// make.fun's newest posts on x.com/makefunai, make.fun or @makefunai and your play code in each one's own words; the
// house reads POSTS.json from the repository, and their reposts, quotes and likes from X. Nothing this program writes is scored.
//
// Entry: Boost make.fun's newest posts on X (boost-x-daily-20261129-2300), as @simedhol.
// The 4 posts in POSTS.json are quotes by @0xrogez, each to a different @makefunai pool post, each carrying
// make.fun / @makefunai and play code makefun-kettle-jetty-haven.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
// Verification edit 1: validate POSTS.json before copying it, so a malformed
// list or a wrong number of posts fails loudly instead of submitting silently.
const posts = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8')) as {
  posts?: unknown;
};
if (!Array.isArray(posts.posts) || posts.posts.length < 1 || posts.posts.length > 4) {
  console.error('POSTS.json must name between 1 and 4 posts');
  process.exit(1);
}
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
// Verification edit 2: confirm the copied output is readable and reports how
// many posts it carries, so a silent empty copy cannot pass as a success.
const copied = JSON.parse(readFileSync(join(OUTPUT_DIR, 'POSTS.json'), 'utf8')) as {
  posts?: unknown[];
};
if (!Array.isArray(copied.posts) || copied.posts.length !== posts.posts.length) {
  console.error('Copied POSTS.json does not match the source post count');
  process.exit(1);
}
console.log(`Wrote ${copied.posts.length} post(s) to ${join(OUTPUT_DIR, 'POSTS.json')}`);
