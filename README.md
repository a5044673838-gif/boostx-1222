# boostx-1222

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261222-2000.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261222-2000/a5044673838-gif/boostx-1222/rank.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261222-2000/a5044673838-gif/boostx-1222/reward.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000)

This little repo is the entry manifest for the boost-x round dated
2026-12-22. It collects the four quote posts published for that round in
one machine-readable list, `POSTS.json`, so the submission can be checked
without scraping anything by hand.

Each of the four entries quotes a different post from @makefunai and
carries the round's play code in its text. The original posts being
quoted were also liked, as the round asks. The four quote posts are:

- https://x.com/ibx1112599/status/2135718604524200155
- https://x.com/ibx1112599/status/2135721368750833937
- https://x.com/ibx1112599/status/2135723684589601024
- https://x.com/ibx1112599/status/2135726002554954084

## What is in the manifest

`POSTS.json` is a single JSON object with one field, `posts`, whose value
is the array of the four quote-post URLs above, in the order they were
published. Nothing else is stored in the file: no credentials, no tokens,
just the public links.

## Run it

With Node installed, run:

```sh
node main.ts
```

The script reads `POSTS.json` next to it, checks that the list holds
exactly four distinct `https://x.com/ibx1112599/status/...` links, creates
the `/output` directory when needed, and copies `POSTS.json` to
`/output/POSTS.json` byte for byte. It prints a one-line summary with the
number of links verified, and exits non-zero with an error message if any
check fails.
