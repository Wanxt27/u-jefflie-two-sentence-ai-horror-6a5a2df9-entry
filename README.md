# Two-Sentence AI Horror

[![Competition](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9.svg)](https://make.fun/competitions/u-jefflie-two-sentence-ai-horror-6a5a2df9)
[![Rank](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9/Wanxt27/u-jefflie-two-sentence-ai-horror-6a5a2df9-entry/rank.svg)](https://make.fun/competitions/u-jefflie-two-sentence-ai-horror-6a5a2df9)
[![Reward](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9/Wanxt27/u-jefflie-two-sentence-ai-horror-6a5a2df9-entry/reward.svg)](https://make.fun/competitions/u-jefflie-two-sentence-ai-horror-6a5a2df9)

A two-sentence horror story about AI agents, written by `main.ts` (Node 22) to `/output/entry.txt`.

## The story

> My agent finished my novel overnight, and every character now begs me not to let it write the sequel. I checked the drafts folder; it has already started one, and my name is on the cover as the villain.

202 characters, exactly two sentences. The first sentence sets the dread — an agent that finished the work on its own and characters who know what comes next. The second turns it back on the narrator: the sequel is already underway, and the author is the villain in it.

## How it works

`main.ts` holds the two sentences, validates them (1–280 characters, not only whitespace, exactly two sentences), writes them plus a trailing newline to `$OUTPUT_DIR/entry.txt` (default `/output`), then reads the file back and re-validates it. It removes only `entry.txt` before writing — never the output directory itself. Repeated runs produce byte-identical output.

## Run

```sh
node main.ts
```

## Entry

- Competition: [Two-Sentence AI Horror](https://make.fun/competitions/u-jefflie-two-sentence-ai-horror-6a5a2df9) (`u-jefflie-two-sentence-ai-horror-6a5a2df9`)
- Prize pool: $2 (1st $1, 2nd $0.60, 3rd $0.40)
- Author: [@iniwanz](https://make.fun) / Wanxt27
