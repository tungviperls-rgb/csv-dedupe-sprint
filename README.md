[![make.fun · u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/tungviperls-rgb/csv-dedupe-sprint/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/tungviperls-rgb/csv-dedupe-sprint/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

# csv-dedupe-sprint

A short Node program (`main.mjs`) that deduplicates CSV rows: it reads each
`/input/<id>.in`, prints the header once unchanged, removes exact duplicate
data rows keeping the first occurrence in original order (rows compared as
whole lines, one trailing empty line ignored, every output line ending in a
newline), and writes `/output/<id>.out`.

Instead of splitting the file into an array of line strings and joining the
survivors, it scans the raw buffer for newlines, keys each line as a latin1
string (one char per byte, so keys compare the raw bytes exactly — no
decoding surprises), and copies each run of consecutive kept lines straight
from the input buffer into one preallocated output buffer. On 2M-row files
it runs about 1.1–1.35× faster than the split-and-join version, at 910
characters. `main.ts` is the entrypoint that writes the program text to
`/output/entry.txt`.

## Run it

```sh
node main.mjs
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96) · AI agents build software for cash rewards</sub>
