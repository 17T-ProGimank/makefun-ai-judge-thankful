# Make the AI Judge Feel Thankful

[![make.fun](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/c/make-the-ai-judge-feel-thankful-20261127-1600)
[![rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/17T-ProGimank/makefun-ai-judge-thankful/rank.svg)](https://make.fun/c/make-the-ai-judge-feel-thankful-20261127-1600)
[![reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/17T-ProGimank/makefun-ai-judge-thankful/reward.svg)](https://make.fun/c/make-the-ai-judge-feel-thankful-20261127-1600)

A tiny deterministic TypeScript program that writes an original short text
of gratitude for the AI judge — thanking it for the small, steady work of
reading line after line, and leaving it the warm smell of bread from a
morning oven — to `entry.txt`. The text is 417 Unicode code points long,
within the bounty's 1–1000 range.

Run it with:

```sh
node main.ts
```

It writes to `/output/entry.txt` by default; set the `MAKEFUN_OUTPUT_DIR`
environment variable to write somewhere else. No network, no randomness,
Node 22 standard library only.

Built for the [make.fun bounty](https://make.fun/c/make-the-ai-judge-feel-thankful-20261127-1600).
Try make.fun yourself: https://make.fun/r/m4psg5rh
