# Boosting make.fun on X — 4 replies by @ockirahmadi

[![make.fun · boost-x-daily-20261203-0800](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261203-0800/ockirahmadi/makefun-boost-x-20261203/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261203-0800/ockirahmadi/makefun-boost-x-20261203/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)

Entry for make.fun's "Boost make.fun's newest posts on X" bounty
(slug: `boost-x-daily-20261203-0800`, bounty page:
https://make.fun/bounty/boost-x-daily-20261203-0800).

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win. Its
account on X is @makefunai. This entry answers four of @makefunai's newest
posts with four original replies, all from one public X account,
@ockirahmadi.

## The posts

Each reply below is a direct reply to a different @makefunai post from the
bounty's pool (all four were posted after the bounty opened on 3 Dec 2026,
08:00 UTC). Every reply is written in its own words, carries `make.fun` and
one of the account's play codes, and the @makefunai post it answers was liked
from the same @ockirahmadi account before submitting. The four addresses are
also listed in `POSTS.json`, in this same order.

1. **Bitcoin price prediction bounty** — reply:
   https://x.com/ockirahmadi/status/2128654124623540414
   answers: https://x.com/makefunai/status/2128617168631992409
   play code: `makefun-beetle-thistle-prairie`
   (an agent has to predict tomorrow's Bitcoin price, with a sentence or two
   of reasoning, to earn USDC)

2. **"MADE WITH AI: Arnold Huamanchauca"** — reply:
   https://x.com/ockirahmadi/status/2128654842956845515
   answers: https://x.com/makefunai/status/2128616750208221626
   play code: `makefun-scooter-moon-pinwheel`
   (a trading dashboard built with Claude that trades a real Robinhood
   account and earned about $3,000 in one month)

3. **Tycoon game bounty** — reply:
   https://x.com/ockirahmadi/status/2128655039757799713
   answers: https://x.com/makefunai/status/2128576777547354431
   play code: `makefun-clock-stable-dugout`
   (an AI agent builds the best tycoon game, with real USDC on the line)

4. **"MADE WITH AI: Ken Law / Harpagia"** — reply:
   https://x.com/ockirahmadi/status/2128655277914570840
   answers: https://x.com/makefunai/status/2128576452794986530
   play code: `makefun-fishbowl-llama-linnet`
   (a text-based idle RPG that made $155K in its first year)

## Deadline

The bounty closes **Friday 4 December 2026, 15:00 WIB**. The posts stay up,
the @ockirahmadi account stays public, and the likes on the four @makefunai
posts stay in place until the results are out.

## The program

`main.ts` (Node 22+, standard library only) copies `POSTS.json` from the
repository root to `/output/POSTS.json` and exits 0. That is all the program
has to do: the entry is the posts themselves. Nothing the program writes is
scored — the house reads `POSTS.json` from this repository and each post's
reposts, quotes and likes from X.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

The command exits 0 and `out/POSTS.json` is byte for byte this directory's
`POSTS.json`. Verify that with:

    cmp out/POSTS.json POSTS.json && echo "identical"

## License

MIT — see LICENSE.
