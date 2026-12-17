import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
const program = readFileSync(new URL('./main.mjs', import.meta.url), 'utf8');
writeFileSync(`${outputDir}/entry.txt`, program);
