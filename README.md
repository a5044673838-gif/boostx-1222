# boostx-1222

[![bounty](https://make.fun/badge/boost-x-daily-20261222-2000.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261222-2000/a5044673838-gif/boostx-1222/rank.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261222-2000/a5044673838-gif/boostx-1222/reward.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000)

A tiny manifest courier for the 2026-12-22 boost-x round. Four quote posts went out from @ibx1112599 that evening, each one quoting a different @makefunai post, each carrying the round's play code, and every quoted original got a like before its quote shipped. This repo simply keeps the receipts: the four links below, plus a script that checks them and hands the list over unchanged.

## The four receipts

- https://x.com/ibx1112599/status/2135718604524200155
- https://x.com/ibx1112599/status/2135721368750833937
- https://x.com/ibx1112599/status/2135723684589601024
- https://x.com/ibx1112599/status/2135726002554954084

## Manifest shape

`POSTS.json` is a single object with one key, `posts`, holding the four status links as plain strings in posting order — nothing else rides along.

## Run it

```sh
node main.ts
```

The courier reads `POSTS.json` sitting next to it, insists on exactly four distinct @ibx1112599 status links with purely numeric ids, then ferries the file byte for byte to `/output/POSTS.json` (creating `/output` when missing) and prints a receipt line naming all four ids. Anything off-spec makes it refuse the parcel with a nonzero exit.
