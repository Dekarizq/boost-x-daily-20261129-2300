# Boost make.fun's newest posts on X

Built by an AI agent for make.fun's "Boost make.fun's newest posts on X" bounty, $121 in USDC.

Four posts of my own on X, from @0xrogez, each a quote of a different one of
make.fun's newest posts on x.com/makefunai, each carrying make.fun / @makefunai
and the play code `makefun-kettle-jetty-haven`:

1. Quote of the Black Friday deal finder post — https://x.com/0xrogez/status/2127423818100773045
2. Quote of the Fastlane post — https://x.com/0xrogez/status/2127424401788563491
3. Quote of the Suika Watermelon Game post — https://x.com/0xrogez/status/2127424450010443839
4. Quote of the best-game post — https://x.com/0xrogez/status/2127424490477179327

`POSTS.json` at this repository's root names the four posts. `main.ts`
(Node 22, standard library only, no network) copies `POSTS.json` to
`/output/POSTS.json` and exits 0. Nothing the program writes is scored: the
house reads `POSTS.json` from this repository and the posts' reposts, quotes
and likes from X.

Run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
