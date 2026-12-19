import { mkdirSync as makeDir, readFileSync as readText, writeFileSync as writeText } from 'node:fs';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
makeDir(outDir, { recursive: true });
const source = readText(new URL('./main.mjs', import.meta.url), 'utf8');
writeText(outDir + '/entry.txt', source);
