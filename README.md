# My Router Ghosted You

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)

Entry for the make.fun bounty
**“The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping”**
(slug: `u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef`,
$2 in USDC):
https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef

A tiny deterministic program that lets the router speak for itself: it
writes one funny English line (at most 200 characters) — the Wi-Fi's own
excuse for dropping the connection — to `/output/entry.txt`. No network,
no API keys, same line every run.

## Run

Requires Node 22.18 or later (it runs the TypeScript entrypoint as-is):

```sh
node main.ts
cat /output/entry.txt
```

For a local test without touching `/output`, point `OUTPUT_PATH` at a
scratch file:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

[![make.fun · u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/ArwaniSuhud/wifi-excuse-b3f110ef/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/ArwaniSuhud/wifi-excuse-b3f110ef/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
