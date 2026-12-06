// Writes one vibe-check line to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "This repo is a conveyor of MIT one-file mains: each a writeFileSync of one joke, three make.fun badges, and a handed-over session that admits Grok Bot kept the chat.");
