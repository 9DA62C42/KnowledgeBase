#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { pathToFileURL } from 'node:url';
import {
  acquireLock,
  collectTokenUsage,
  getLockPath,
  isExistingTokenUsageEmpty,
  normalizeGeneratedAt,
  readExistingTarget,
  resolveRepoRoot,
  serializeTokenUsage,
  writeFileAtomic,
} from './lib.mjs';

const USAGE = `Usage: node scripts/token-usage/update.mjs [options]

Collect project-attributed AI token usage from local OpenCode and Codex records.

Options:
  --repo <path>     Repository root (default: current Git top-level or cwd)
  --target <path>   Output JSON path (default: <repo>/src/data/ai-token-usage.json)
  --now <ISO>       Override generatedAt timestamp (UTC output, truncated to seconds)
  --quiet           Suppress success output
  --allow-empty     Allow replacing an existing non-empty file with zero-total data
  -h, --help        Show this help

Environment:
  OPENCODE_DB           Override the OpenCode SQLite database path
  CODEX_HOME            Override the Codex home directory
  TOKEN_USAGE_TARGET    Override the output JSON path
  TOKEN_USAGE_NOW       Override generatedAt timestamp
`;

function parseArgs(argv) {
  const options = {
    repo: undefined,
    target: undefined,
    now: undefined,
    quiet: false,
    allowEmpty: false,
    help: false,
  };

  const readValue = (name, index) => {
    if (index + 1 >= argv.length) {
      throw new Error(`Missing value for ${name}.`);
    }
    return argv[index + 1];
  };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];

    if (arg === '--help' || arg === '-h') {
      options.help = true;
    } else if (arg === '--quiet') {
      options.quiet = true;
    } else if (arg === '--allow-empty') {
      options.allowEmpty = true;
    } else if (arg === '--repo') {
      options.repo = readValue('--repo', index);
      index += 1;
    } else if (arg.startsWith('--repo=')) {
      options.repo = arg.slice('--repo='.length);
    } else if (arg === '--target') {
      options.target = readValue('--target', index);
      index += 1;
    } else if (arg.startsWith('--target=')) {
      options.target = arg.slice('--target='.length);
    } else if (arg === '--now') {
      options.now = readValue('--now', index);
      index += 1;
    } else if (arg.startsWith('--now=')) {
      options.now = arg.slice('--now='.length);
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }

  for (const [name, value] of [
    ['--repo', options.repo],
    ['--target', options.target],
    ['--now', options.now],
  ]) {
    if (value !== undefined && String(value).trim() === '') {
      throw new Error(`Value for ${name} cannot be empty.`);
    }
  }

  return options;
}

function resolveTargetPath({ targetArg, repoRoot, env, cwd }) {
  if (targetArg !== undefined) {
    return path.resolve(cwd, targetArg);
  }
  if (env && typeof env.TOKEN_USAGE_TARGET === 'string' && env.TOKEN_USAGE_TARGET.trim() !== '') {
    return path.resolve(cwd, env.TOKEN_USAGE_TARGET);
  }
  return path.join(repoRoot, 'src', 'data', 'ai-token-usage.json');
}

export function runUpdate(
  options,
  { env = process.env, cwd = process.cwd(), lockOptions = {} } = {},
) {
  const repoRoot = resolveRepoRoot(options.repo, { cwd });

  const targetPath = resolveTargetPath({
    targetArg: options.target,
    repoRoot,
    env,
    cwd,
  });

  const nowOverride =
    options.now !== undefined
      ? options.now
      : env && typeof env.TOKEN_USAGE_NOW === 'string' && env.TOKEN_USAGE_NOW.trim() !== ''
        ? env.TOKEN_USAGE_NOW
        : null;
  const generatedAt = normalizeGeneratedAt(nowOverride);

  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  const lockPath = getLockPath(targetPath);
  const lock = acquireLock(lockPath, {
    timeoutMs: 2000,
    staleMs: 60000,
    retryMs: 50,
    ...lockOptions,
  });

  if (lock === null) {
    return { skipped: true, reason: 'locked', targetPath };
  }

  try {
    const data = collectTokenUsage({
      repoRoot,
      generatedAt,
      opencodeDb:
        env && typeof env.OPENCODE_DB === 'string' && env.OPENCODE_DB.trim() !== ''
          ? env.OPENCODE_DB
          : undefined,
      codexHome:
        env && typeof env.CODEX_HOME === 'string' && env.CODEX_HOME.trim() !== ''
          ? env.CODEX_HOME
          : undefined,
      env,
    });

    const existing = readExistingTarget(targetPath);
    if (
      data.totalTokens === 0 &&
      existing.exists &&
      !isExistingTokenUsageEmpty(existing.raw) &&
      !options.allowEmpty
    ) {
      throw new Error(
        'Refusing to replace existing non-empty token usage data with zero-total output; pass --allow-empty to override.',
      );
    }

    const serialized = serializeTokenUsage(data);
    if (existing.exists && existing.raw === serialized) {
      return { skipped: false, wrote: false, unchanged: true, data, targetPath };
    }

    writeFileAtomic(targetPath, serialized);
    return { skipped: false, wrote: true, unchanged: false, data, targetPath };
  } finally {
    lock.release();
  }
}

export function main(argv = process.argv.slice(2), { env = process.env, cwd = process.cwd() } = {}) {
  const options = parseArgs(argv);

  if (options.help) {
    process.stdout.write(USAGE);
    return 0;
  }

  let result;
  try {
    result = runUpdate(options, { env, cwd });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    process.stderr.write(`Token usage update failed: ${message}\n`);
    return 1;
  }

  if (result.skipped) {
    process.stderr.write('Token usage update skipped: another update is already in progress.\n');
    return 0;
  }

  if (!options.quiet) {
    const data = result.data;
    const verb = result.wrote ? 'updated' : 'unchanged';
    process.stdout.write(
      `AI token usage ${verb} (${data.sources.length} sources, ${data.totalSessions} sessions, ${data.totalTokens} tokens).\n`,
    );
  }

  return 0;
}

function isDirectRun() {
  if (!process.argv[1]) return false;
  try {
    return pathToFileURL(fs.realpathSync(process.argv[1])).href === import.meta.url;
  } catch {
    return pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;
  }
}

if (isDirectRun()) {
  process.exitCode = main();
}
