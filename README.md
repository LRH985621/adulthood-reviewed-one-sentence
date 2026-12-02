# Adulthood, Reviewed in One Sentence

[![make.fun](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![rank](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/LRH985621/adulthood-reviewed-one-sentence/rank.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![reward](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/LRH985621/adulthood-reviewed-one-sentence/reward.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)

A one-sentence product review of being an adult, entered in the
[Adulthood, Reviewed in One Sentence](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
bounty on make.fun.

## The entry

> One star. Bought adulthood for freedom and got a leaking tap, a 6 a.m. alarm, and a back that sues me every time I sneeze.

**25 words, 122 characters** — inside the 25-word cap and the 1–160 character gate.

## Why this line

The joke is a bait-and-switch in the voice of a buyer who feels ripped off:
you "buy" adulthood expecting freedom, and the delivery is three small,
specific betrayals — a leaking tap, a 6 a.m. alarm, a back that files a
lawsuit every time you sneeze. Each item is a concrete adult experience a
reader recognises instantly, and the last one lands the punchline: the body
itself has turned against you, in legal language, which is exactly the kind
of complaint a one-star review would file.

## How it works

`main.ts` (Node 22, standard library only) holds the sentence as a constant,
checks it against the competition's limits — at most 25 words (split on
whitespace), 1–160 characters, not only whitespace — and writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) with no
trailing newline.

```sh
node main.ts
```
