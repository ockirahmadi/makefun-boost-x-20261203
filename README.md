# make.fun Boost X entry — 4 Dec 2026

Entry for make.fun's "Boost make.fun's newest posts on X" bounty
(slug: `boost-x-daily-20261203-0800`).

## The entry

Four posts by @ockirahmadi on X, each a direct reply to a different one of
@makefunai's newest posts, each carrying make.fun and one of the account's
play codes. The posts' addresses are in `POSTS.json`:

- https://x.com/ockirahmadi/status/2128654124623540414 — reply to @makefunai's Bitcoin price prediction bounty post
- https://x.com/ockirahmadi/status/2128654842956845515 — reply to @makefunai's "MADE WITH AI: Arnold Huamanchauca" post
- https://x.com/ockirahmadi/status/2128655039757799713 — reply to @makefunai's tycoon game bounty post
- https://x.com/ockirahmadi/status/2128655277914570840 — reply to @makefunai's "MADE WITH AI: Ken Law / Harpagia" post

Each make.fun post answered was liked from the same @ockirahmadi account
before submitting.

## The program

`main.ts` (Node 22+, standard library only) copies `POSTS.json` from the
repository root to `/output/POSTS.json` and exits 0. Nothing the program
writes is scored — the house reads `POSTS.json` from this repository and the
posts from X.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the
command exits 0.

## License

MIT — see LICENSE.
