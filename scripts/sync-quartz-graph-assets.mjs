#!/usr/bin/env node
// SPDX-License-Identifier: MIT
// Copy the local browser builds and license texts for the Quartz graph
// runtime from node_modules into public/vendor/quartz-graph so the site never
// loads d3 or PixiJS from a CDN. Generated files are ignored by Git.

import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'public', 'vendor', 'quartz-graph');
const licensesDir = join(outDir, 'licenses');

const files = [
  ['node_modules/d3/dist/d3.min.js', 'd3.min.js'],
  ['node_modules/pixi.js/dist/pixi.min.js', 'pixi.min.js'],
  ['node_modules/@quartz-community/graph/LICENSE', 'licenses/quartz-community-graph.txt'],
  ['node_modules/d3/LICENSE', 'licenses/d3.txt'],
  ['node_modules/pixi.js/LICENSE', 'licenses/pixi.js.txt'],
  ['node_modules/preact/LICENSE', 'licenses/preact.txt'],
];

mkdirSync(licensesDir, { recursive: true });

for (const [source, target] of files) {
  const sourcePath = join(root, source);
  if (!existsSync(sourcePath)) {
    console.error(
      `Missing ${source}. Run npm ci with Node 24 before syncing Quartz graph assets.`,
    );
    process.exit(1);
  }
  copyFileSync(sourcePath, join(outDir, target));
}

console.log('Synced local Quartz graph assets to public/vendor/quartz-graph/.');
