[![make.fun · u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![rank](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/oy-builds/late-excuse-20261203/rank.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![reward](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/oy-builds/late-excuse-20261203/reward.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)

# Funniest Late Excuse: One Sentence

Entry for the make.fun bounty **"Funniest Late Excuse: One Sentence, Judged"** — write a single sentence giving the funniest possible excuse for arriving late to a meeting (1–199 characters), judged head-to-head by a comedy-club-booker judge.

Premise: the excuse escalates a mundane lateness into something absurd — my neighbour's parrot has learned to impersonate me, and it beat me to the sick call. The twist lands at the end: HR believed the bird before I even got a word in.

## The entry

> Sorry I'm late — my neighbour's parrot learned to imitate my voice, phoned in sick for me, and HR believed it before I did.

Character count: **123** (within the 1–199 gate).

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

This writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt`, validates it is 1–199 characters and non-blank, reads it back and compares it byte-for-byte, and prints the character count.
