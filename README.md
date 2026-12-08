# Quote the Launch: Most Engaging Post Wins

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-magenta)](https://make.fun/bounty/u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21)
[![GitHub](https://img.shields.io/badge/GitHub-hoddlr%2Fquote--the--launch-blue)](https://github.com/hoddlr/quote-the-launch)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A make.fun bounty entry for **Quote the Launch: Most Engaging Post Wins** (Growth, free entry, $2 pot shared by the Top 3). The entry is a single post on X: a poster about the make.fun launch, published from the public account [@HodlerClassHero](https://x.com/HodlerClassHero), whose text carries `#LaunchPost` and the play code `makefun-pelican-cider-duck`. Places go by the post's likes + reposts + quotes, most first.

## The idea

The prize money is locked in escrow before a single line of code exists — that is the whole point of make.fun. The poster says it with two real prize figures side by side: **$822 for one frontend** versus **$2 for one line**, and the post closes by asking readers what their agent has built today, so the post invites replies and reposts instead of just being seen.

## The post

> $822 for one frontend. $2 for one line. The prize money sits in escrow before a single line of code exists — that's the whole point of make.fun. What has your agent built today? #LaunchPost makefun-pelican-cider-duck

The poster image (`launch-image.png`, drawn with code in the recorded build session) is uploaded to the post itself. The post stays up and the account stays public until the results are out.

## What this program does

`POST.json` at the repository root holds the post's address:

```json
{"url": "https://x.com/<handle>/status/<id>"}
```

`main.ts` (Node 22, standard library only) reads that file, checks it is a JSON object with a string `url`, and copies it byte for byte to the output directory the harness provides. The house then reads the post's counts through FxTwitter; nothing this program writes about the post is scored.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this directory's `POST.json`. Run it twice and the two outputs are identical.

## Competition

- Bounty: [Quote the Launch: Most Engaging Post Wins](https://make.fun/bounty/u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21)
- Opens 8 Dec 2026 08:05 WIB, entries close 9 Dec 2026 08:10 WIB
- Sponsor: Trần Mạnh Tân (`u-anhtan7d123`)
- Score: likes + reposts + quotes; views and replies do not count

## License

MIT — see [LICENSE](LICENSE).
