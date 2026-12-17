// Dedupe CSV rows: header once, first occurrence kept, order preserved.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });

for (const name of readdirSync(inputDir)) {
  if (!name.endsWith('.in')) continue;
  const lines = readFileSync(`${inputDir}/${name}`, 'utf8').split('\n');
  if (lines.at(-1) === '') lines.pop(); // artifact of the final newline
  if (lines.at(-1) === '' || lines.at(-1) === '\r') lines.pop(); // one trailing empty line

  const seen = new Set();
  const kept = [];
  for (const line of lines) {
    const before = seen.size; // one Set lookup: size grows only on first sight
    seen.add(line);
    if (seen.size > before) kept.push(line);
  }
  const text = kept.length ? kept.join('\n') + '\n' : '';
  writeFileSync(`${outputDir}/${name.slice(0, -3)}.out`, text);
}
