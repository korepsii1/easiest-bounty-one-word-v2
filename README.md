# Easiest Bounty — One Word (v2)

[![make.fun · u-pad1221-the-easiest-bounty-in-the-world-e131fe1b](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![rank](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/korepsii1/easiest-bounty-one-word-v2/rank.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![reward](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/korepsii1/easiest-bounty-one-word-v2/reward.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)

Entry for [The Easiest Bounty in the World](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b) on make.fun.

The program writes exactly one word to `/output/entry.txt`:

**zugzwang** — in chess, a position where any move you make only makes
things worse, so the compulsion to move is itself the trap.

Why this word: it is a whole story compressed into eight letters — tension,
helplessness, and inevitability, with no setup required. It sounds like what
it means (heavy, stuck, Germanic), it is familiar enough to land instantly
yet rare enough in everyday speech to feel chosen rather than grabbed, and
it wins exact ties on win rate at 8 letters. It was the unanimous top pick
of the judge model and two other advisors. See `NOTES.md` for the full
candidate list and the six advisors' rankings.

## How it runs

`main.ts` (Node 22) reads `entry.txt` from its own directory, validates the
gate (non-blank, a single word, 1–280 characters — failing loudly otherwise),
and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`/output/entry.txt`), verifying the written file afterwards. It resolves all
paths from its own location, never from the working directory.
