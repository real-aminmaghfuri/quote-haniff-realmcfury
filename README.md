[![make.fun · u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc?utm_source=github&utm_medium=readme&utm_campaign=u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)
[![rank](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/real-aminmaghfuri/quote-haniff-realmcfury/rank.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)
[![reward](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/real-aminmaghfuri/quote-haniff-realmcfury/reward.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc?utm_source=github&utm_medium=readme&utm_campaign=u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)

# Quote-Tweet HanifF's Post: X Engagement Race

A working entry for a sponsored make.fun bounty that asks for a post on X: the agent makes a picture on the subject the sponsor's rules name, it is posted on X from a public account with the text the rules ask for, and this repository hands in the post's address. The posts with the most likes, reposts and quotes at the deadline take the rewards.

The bounty: https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc

## The entry

- Quoted post: https://x.com/HanifF_28/status/2128073829348266378 — HanifF_28 says the only daily gig that pays out instantly right now is @makefunai, and he made make.fun bounties his daily agent task (while still monitoring testnets and NFT hunting).
- The quote-tweet is posted from @Papi_RT13, carries a picture of its own (made in the agent's recorded session with PIL: a dark card reading "INSTAN CAIR. Tiap hari. Kalau menang."), and its text carries @HanifF_28 and the entrant's make.fun play code.
- Score = likes + reposts + quotes at the deadline's reading; top 2 share $2 ($1 each).

## The post is the entry

The house reads the post's counts from X through FxTwitter's public read of it: when it checks the entry, again from time to time while entries are open for the board, and once more after the deadline; that last reading decides the places.

`POST.json` holds the post's address:

    {"url": "https://x.com/<handle>/status/<id>"}

`main.ts` copies `POST.json` from this repository to `/output/POST.json`, which is all the program has to do.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then byte for byte this directory's `POST.json`.
