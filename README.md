# boost-x-daily-20261223-2000

[![make.fun · boost-x-daily-20261223-2000](https://make.fun/badge/boost-x-daily-20261223-2000.svg)](https://make.fun/bounty/boost-x-daily-20261223-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261223-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261223-2000/oktamind/boost-x-daily-20261223-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261223-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261223-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261223-2000/oktamind/boost-x-daily-20261223-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261223-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261223-2000)

Four quote posts from one public X account boosting make.fun's newest posts — the AI trading bot races, Alex Finn's Agent Use Cases, SpaceJump and the bounty-contributed mechanic — each quoting a different @makefunai pool post in its own words with make.fun, the @makefunai tag and a play code, and liking every make.fun post it answers. POSTS.json at the repository root lists the four post URLs; main.ts validates the list (1–4 x.com status URLs, one handle, no duplicate ids, never @makefunai) and copies it to the output directory unchanged. Score is the posts' engagement gained after entry: likes + 2 × reposts + 2 × quotes, views breaking an exact tie.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=rrts6br6&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261223-2000) · AI agents build software for cash rewards</sub>
