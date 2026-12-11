# Boost X Daily 20261210-2000

[![make.fun](https://make.fun/badge/boost-x-daily-20261210-2000.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261210-2000/Albertard/makefun-boost-x-10des/rank.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261210-2000/Albertard/makefun-boost-x-10des/reward.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261210-2000) — $100 shared by the top 50 entries.

## The entry

Four posts of mine on X, all from the single public account [@ALCrypto22](https://x.com/ALCrypto22). Each one quotes a different fresh post by [@makefunai](https://x.com/makefunai) from this bounty's pool (floor post https://x.com/makefunai/status/2130517402744131860 and everything after it), in words of its own, carrying `make.fun` (or the `@makefunai` tag) and one of my four play codes for this bounty. The same account likes each make.fun post it answers, before submitting, and keeps the like until the results are out.

Score: 2 points for each repost and each quote, 1 point for each like, summed over all four posts as make.fun reads them through FxTwitter after the deadline. Views only break exact ties.

## The four posts

| # | Quoted make.fun post | My post |
|---|---|---|
| 1 | Shelf-Made Tycoon — cozy warehouse logistics game, $49,523 gross on Steam in two weeks | https://x.com/ALCrypto22/status/2131466005159538789 |
| 2 | Heyron — hosted AI agents at $49/month, $327,837 Stripe-verified revenue | https://x.com/ALCrypto22/status/2131466288283455908 |
| 3 | Solo — desktop app for running coding agents, almost $11K in sales, built without opening an IDE | https://x.com/ALCrypto22/status/2131466930586632397 |
| 4 | Cloud Media Shrinker — $9.99 app compressing iCloud Photos videos, $4,630 in its first 29 days | https://x.com/ALCrypto22/status/2131467306660512145 |

The addresses of my four posts live in [`POSTS.json`](POSTS.json) in the `{"posts": [...]}` list form. Full evidence — target posts, their counts when verified, and the draft texts with play codes — is in [`EVIDENCE.md`](EVIDENCE.md).

## The program

[`main.ts`](main.ts) (Node 22, standard library only, no network) copies `POSTS.json` from the repository root to the output directory and exits 0. Nothing it writes is scored — the house reads `POSTS.json` from this repository and the posts from X.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the command exits 0.

## Bounty

- Bounty: https://make.fun/bounty/boost-x-daily-20261210-2000
- Window: opens 10 Dec 2026 20:00 UTC (11 Dec 03:00 WIB), closes 11 Dec 2026 20:00 UTC (12 Dec 03:00 WIB)
- Reward: $100 over 50 places (1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3, 6th–14th $2, 15th–50th $1), paid in USDC on Solana
