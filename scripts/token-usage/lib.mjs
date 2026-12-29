import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { execFileSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';

export const SCHEMA_VERSION = 2;
export const SCOPE = 'project-attributed';
export const UNIT = 'tokens';
export const COUNTING_START = '2026-12-25T02:52:00Z';
export const COUNTING_START_LOCAL = '2026-12-25 10:52 UTC+08';
export const COUNTING_START_MS = Date.parse(COUNTING_START);
export const METHODOLOGY_VERSION = 1;

export const SOURCE_LABELS = Object.freeze({
  opencode: 'OpenCode',
  codex: 'Codex',
});

export const SOURCE_ORDER = Object.freeze(['opencode', 'codex']);

const ISO_TIMESTAMP_PATTERN =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;

const OPENCODE_REQUIRED_COLUMNS = [
  'id',
  'directory',
  'time_created',
  'fork_session_id',
  'tokens_input',
  'tokens_output',
  'tokens_reasoning',
  'tokens_cache_read',
  'tokens_cache_write',
];

const MAX_SAFE = Number.MAX_SAFE_INTEGER;

export function normalizeTokenValue(value, label) {
  if (value === null || value === undefined) return 0;

  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new Error(`Invalid token count for ${label}: expected a finite number.`);
  }

  if (!Number.isInteger(value) || value < 0 || value > MAX_SAFE) {
    throw new Error(`Invalid token count for ${label}: expected a nonnegative safe integer.`);
  }

  return value;
}

export function addTokenCounts(a, b, label = 'token total') {
  const sum = a + b;
  if (!Number.isSafeInteger(sum) || sum < 0) {
    throw new Error(`Token count overflow while computing ${label}.`);
  }
  return sum;
}

/**
 * Normalize an OpenCode session_v2 row into the public token categories.
 * inputTokens includes uncached input, cache reads, and cache writes.
 * outputTokens includes generated output and reasoning.
 */
export function normalizeOpenCodeRow(row) {
  const rawInput = normalizeTokenValue(row.tokens_input, 'OpenCode tokens_input');
  const cacheRead = normalizeTokenValue(row.tokens_cache_read, 'OpenCode tokens_cache_read');
  const cacheWrite = normalizeTokenValue(row.tokens_cache_write, 'OpenCode tokens_cache_write');
  const rawOutput = normalizeTokenValue(row.tokens_output, 'OpenCode tokens_output');
  const reasoning = normalizeTokenValue(row.tokens_reasoning, 'OpenCode tokens_reasoning');

  const inputTokens = addTokenCounts(
    addTokenCounts(rawInput, cacheRead, 'OpenCode input tokens'),
    cacheWrite,
    'OpenCode input tokens',
  );
  const outputTokens = addTokenCounts(rawOutput, reasoning, 'OpenCode output tokens');
  const totalTokens = addTokenCounts(inputTokens, outputTokens, 'OpenCode total tokens');

  return {
    inputTokens,
    cachedInputTokens: cacheRead,
    outputTokens,
    reasoningTokens: reasoning,
    totalTokens,
  };
}

/**
 * Normalize a Codex cumulative total_token_usage object.
 * Cached input and reasoning output are subsets and are never added again.
 */
export function normalizeCodexUsage(usage) {
  const inputTokens = normalizeTokenValue(usage.input_tokens, 'Codex input_tokens');
  const cachedInputTokens = normalizeTokenValue(
    usage.cached_input_tokens,
    'Codex cached_input_tokens',
  );
  const outputTokens = normalizeTokenValue(usage.output_tokens, 'Codex output_tokens');
  const reasoningTokens = normalizeTokenValue(
    usage.reasoning_output_tokens,
    'Codex reasoning_output_tokens',
  );

  if (cachedInputTokens > inputTokens) {
    throw new Error('Invalid Codex token usage: cached input tokens exceed input tokens.');
  }
  if (reasoningTokens > outputTokens) {
    throw new Error('Invalid Codex token usage: reasoning tokens exceed output tokens.');
  }

  const computedTotal = addTokenCounts(inputTokens, outputTokens, 'Codex total tokens');
  let totalTokens = computedTotal;

  if (usage.total_tokens !== null && usage.total_tokens !== undefined) {
    const reportedTotal = normalizeTokenValue(usage.total_tokens, 'Codex total_tokens');
    totalTokens = reportedTotal === computedTotal ? reportedTotal : computedTotal;
  }

  return {
    inputTokens,
    cachedInputTokens,
    outputTokens,
    reasoningTokens,
    totalTokens,
  };
}

function normalizeExistingPath(value) {
  try {
    return fs.realpathSync(value);
  } catch {
    return path.resolve(value);
  }
}

function buildAllowedSet(allowedDirectories) {
  const allowed = new Set();
  for (const directory of allowedDirectories) {
    if (typeof directory !== 'string' || directory.length === 0) continue;
    allowed.add(normalizeExistingPath(directory));
  }
  return allowed;
}

export function resolveRepoRoot(repoArg, { cwd = process.cwd() } = {}) {
  let candidate;

  if (repoArg !== undefined && repoArg !== null) {
    if (typeof repoArg !== 'string' || repoArg.trim() === '') {
      throw new Error('Repository path cannot be empty.');
    }
    candidate = path.resolve(cwd, repoArg);
  } else {
    try {
      const topLevel = execFileSync('git', ['rev-parse', '--show-toplevel'], {
        cwd,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      }).trim();
      candidate = topLevel || cwd;
    } catch {
      candidate = cwd;
    }
  }

  let resolved;
  try {
    resolved = fs.realpathSync(candidate);
  } catch (error) {
    throw new Error(`Repository directory is not accessible: ${error.code || error.message}`);
  }

  let stat;
  try {
    stat = fs.statSync(resolved);
  } catch (error) {
    throw new Error(`Repository directory is not accessible: ${error.code || error.message}`);
  }
  if (!stat.isDirectory()) {
    throw new Error('Repository path is not a directory.');
  }

  return resolved;
}

/**
 * Resolve the verified project directories: the repository root plus any Git worktrees.
 */
export function resolveAllowedDirectories(repoRoot) {
  const directories = new Set();
  const add = (value) => {
    if (typeof value !== 'string' || value.length === 0) return;
    directories.add(normalizeExistingPath(value));
  };

  add(repoRoot);

  try {
    const porcelain = execFileSync('git', ['-C', repoRoot, 'worktree', 'list', '--porcelain'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });

    for (const line of porcelain.split('\n')) {
      if (!line.startsWith('worktree ')) continue;
      const worktreePath = line.slice('worktree '.length).trim();
      if (!worktreePath) continue;
      if (fs.existsSync(worktreePath)) add(worktreePath);
    }
  } catch {
    // Not a Git checkout or git is unavailable: only the resolved root is verified.
  }

  return [...directories];
}

export function normalizeGeneratedAt(value) {
  if (value === null || value === undefined || value === '') {
    return `${new Date().toISOString().slice(0, 19)}Z`;
  }

  if (typeof value !== 'string') {
    throw new Error('generatedAt must be an ISO 8601 timestamp string.');
  }

  const trimmed = value.trim();
  if (!ISO_TIMESTAMP_PATTERN.test(trimmed)) {
    throw new Error('generatedAt must be an ISO 8601 timestamp with a timezone (for example 2026-12-27T08:30:00Z).');
  }

  const localMatch = trimmed.slice(0, 19);
  const [year, month, day, hour, minute, second] = localMatch
    .split(/[-T:]/)
    .map((part) => Number(part));
  const check = new Date(Date.UTC(year, month - 1, day, hour, minute, second));
  if (
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > 31 ||
    hour > 23 ||
    minute > 59 ||
    second > 59 ||
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day ||
    check.getUTCHours() !== hour ||
    check.getUTCMinutes() !== minute ||
    check.getUTCSeconds() !== second
  ) {
    throw new Error('generatedAt is not a real calendar timestamp.');
  }

  const parsedMs = Date.parse(trimmed);
  if (!Number.isFinite(parsedMs)) {
    throw new Error('generatedAt is not a valid timestamp.');
  }

  return `${new Date(parsedMs).toISOString().slice(0, 19)}Z`;
}

export function serializeTokenUsage(data) {
  return `${JSON.stringify(data, null, 2)}\n`;
}

function emptyTotals() {
  return {
    sessions: 0,
    inputTokens: 0,
    cachedInputTokens: 0,
    outputTokens: 0,
    reasoningTokens: 0,
    totalTokens: 0,
  };
}

function addUsageToTotals(totals, usage) {
  totals.sessions = addTokenCounts(totals.sessions, 1, 'session count');
  totals.inputTokens = addTokenCounts(totals.inputTokens, usage.inputTokens, 'input tokens');
  totals.cachedInputTokens = addTokenCounts(
    totals.cachedInputTokens,
    usage.cachedInputTokens,
    'cached input tokens',
  );
  totals.outputTokens = addTokenCounts(totals.outputTokens, usage.outputTokens, 'output tokens');
  totals.reasoningTokens = addTokenCounts(
    totals.reasoningTokens,
    usage.reasoningTokens,
    'reasoning tokens',
  );
  totals.totalTokens = addTokenCounts(totals.totalTokens, usage.totalTokens, 'total tokens');
}

function aggregateUsages(id, usages) {
  const totals = emptyTotals();
  for (const usage of usages) {
    addUsageToTotals(totals, usage);
  }
  if (totals.totalTokens !== totals.inputTokens + totals.outputTokens) {
    throw new Error(`Normalized token total mismatch for source ${id}.`);
  }
  return { id, label: SOURCE_LABELS[id], ...totals };
}

export function buildTokenUsageData({ generatedAt, usagesBySource }) {
  const sources = [];

  for (const id of SOURCE_ORDER) {
    const usages = usagesBySource[id] || [];
    const source = aggregateUsages(id, usages);
    if (source.sessions > 0 || source.totalTokens > 0) {
      sources.push({
        id: source.id,
        label: source.label,
        sessions: source.sessions,
        inputTokens: source.inputTokens,
        cachedInputTokens: source.cachedInputTokens,
        outputTokens: source.outputTokens,
        reasoningTokens: source.reasoningTokens,
        totalTokens: source.totalTokens,
      });
    }
  }

  let totalSessions = 0;
  let totalTokens = 0;
  for (const source of sources) {
    totalSessions = addTokenCounts(totalSessions, source.sessions, 'total sessions');
    totalTokens = addTokenCounts(totalTokens, source.totalTokens, 'total tokens');
  }

  return {
    schemaVersion: SCHEMA_VERSION,
    scope: SCOPE,
    unit: UNIT,
    countingStart: COUNTING_START,
    countingStartLocal: COUNTING_START_LOCAL,
    generatedAt,
    methodologyVersion: METHODOLOGY_VERSION,
    sources,
    totalSessions,
    totalTokens,
  };
}

/**
 * Read OpenCode logical sessions from the local database in read-only mode.
 * Returns normalized usage objects; never returns titles, ids, or directories to callers
 * that serialize public output.
 */
export function readOpenCodeUsage({
  dbPath,
  allowedDirectories = [],
  countingStartMs = COUNTING_START_MS,
}) {
  if (typeof dbPath !== 'string' || dbPath.length === 0) {
    throw new Error('OpenCode database path is required.');
  }

  if (!fs.existsSync(dbPath)) {
    return [];
  }

  const allowedSet = buildAllowedSet(allowedDirectories);
  const directoryCache = new Map();
  const normalizeDirectory = (directory) => {
    if (!directoryCache.has(directory)) {
      directoryCache.set(directory, normalizeExistingPath(directory));
    }
    return directoryCache.get(directory);
  };

  let db = null;
  try {
    db = new DatabaseSync(dbPath, { readOnly: true });
    try {
      db.exec('PRAGMA busy_timeout = 5000');
    } catch {
      // busy_timeout is best-effort; read-only access still works without it.
    }

    const columns = db
      .prepare('PRAGMA table_info(session_v2)')
      .all()
      .map((row) => row.name);

    if (columns.length === 0) {
      throw new Error('OpenCode database is missing the session_v2 table.');
    }

    const missingColumns = OPENCODE_REQUIRED_COLUMNS.filter(
      (column) => !columns.includes(column),
    );
    if (missingColumns.length > 0) {
      throw new Error(
        `OpenCode session_v2 table is missing required columns: ${missingColumns.join(', ')}.`,
      );
    }

    const rows = db
      .prepare(
        `SELECT
           id,
           directory,
           time_created,
           fork_session_id,
           tokens_input,
           tokens_output,
           tokens_reasoning,
           tokens_cache_read,
           tokens_cache_write
         FROM session_v2
         ORDER BY id`,
      )
      .all();

    const seenIds = new Set();
    const usages = [];

    for (const row of rows) {
      if (row.fork_session_id !== null && row.fork_session_id !== undefined) continue;
      if (typeof row.id !== 'string' || row.id.length === 0) continue;
      if (seenIds.has(row.id)) continue;

      if (typeof row.time_created !== 'number' || !Number.isFinite(row.time_created)) continue;
      if (row.time_created < countingStartMs) continue;

      if (typeof row.directory !== 'string' || row.directory.length === 0) continue;
      if (!allowedSet.has(normalizeDirectory(row.directory))) continue;

      seenIds.add(row.id);
      usages.push(normalizeOpenCodeRow(row));
    }

    return usages;
  } catch (error) {
    throw new Error(`Failed to read OpenCode token usage: ${error.message}`);
  } finally {
    if (db !== null) {
      try {
        db.close();
      } catch {
        // Closing a read-only handle should not mask the original failure.
      }
    }
  }
}

export function collectCodexFiles({ codexHome, homeDir = os.homedir() }) {
  const home = homeDir || os.homedir();
  const configuredHome = codexHome || path.join(home, '.codex');

  const candidateRoots = [
    path.join(configuredHome, 'sessions'),
    path.join(configuredHome, 'archived_sessions'),
    path.join(home, '.codex', 'sessions'),
    path.join(home, '.codex', 'archived_sessions'),
  ];

  const roots = [];
  const seenRoots = new Set();
  for (const root of candidateRoots) {
    if (!fs.existsSync(root)) continue;
    let realRoot;
    try {
      realRoot = fs.realpathSync(root);
    } catch (error) {
      throw new Error(`Failed to resolve Codex records directory: ${error.message}`);
    }
    if (seenRoots.has(realRoot)) continue;
    seenRoots.add(realRoot);
    roots.push(realRoot);
  }

  const files = new Map();
  const walk = (directory) => {
    let entries;
    try {
      entries = fs.readdirSync(directory, { withFileTypes: true });
    } catch (error) {
      throw new Error(`Failed to read Codex records directory: ${error.message}`);
    }

    entries.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));

    for (const entry of entries) {
      const fullPath = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.isFile() && entry.name.endsWith('.jsonl')) {
        let realPath;
        try {
          realPath = fs.realpathSync(fullPath);
        } catch (error) {
          throw new Error(`Failed to resolve Codex session record: ${error.message}`);
        }
        if (!files.has(realPath)) files.set(realPath, fullPath);
      }
    }
  };

  for (const root of roots) walk(root);

  return [...files.keys()].sort();
}

function readCodexCandidate(filePath, allowedSet, countingStartMs, normalizeDirectory) {
  let content;
  try {
    content = fs.readFileSync(filePath, 'utf8');
  } catch (error) {
    throw new Error(`Failed to read a Codex session record: ${error.message}`);
  }

  let meta = null;
  let metaStatus = 'pending';
  let greatestUsage = null;

  let start = 0;
  while (start <= content.length) {
    let end = content.indexOf('\n', start);
    if (end === -1) end = content.length;
    const line = content.slice(start, end);
    const isLast = end === content.length;
    start = end + 1;

    if (line.length > 0 && (line.includes('session_meta') || line.includes('token_count'))) {
      let obj = null;
      try {
        obj = JSON.parse(line);
      } catch {
        obj = null;
      }

      if (obj !== null && typeof obj === 'object' && !Array.isArray(obj)) {
        if (obj.type === 'session_meta' && meta === null) {
          const payload =
            obj.payload !== null && typeof obj.payload === 'object' && !Array.isArray(obj.payload)
              ? obj.payload
              : {};

          const id =
            typeof payload.id === 'string' && payload.id.length > 0
              ? payload.id
              : typeof payload.session_id === 'string' && payload.session_id.length > 0
                ? payload.session_id
                : null;
          const cwd =
            typeof payload.cwd === 'string' && payload.cwd.length > 0 ? payload.cwd : null;
          const timestamp =
            typeof payload.timestamp === 'string' && payload.timestamp.length > 0
              ? payload.timestamp
              : typeof obj.timestamp === 'string' && obj.timestamp.length > 0
                ? obj.timestamp
                : null;

          meta = {
            id,
            cwd,
            timestamp,
            parentThreadId: payload.parent_thread_id ?? null,
            forkedFrom: payload.forked_from ?? payload.fork_from ?? null,
            historyStartOrdinal: payload.subagent_history_start_ordinal ?? null,
          };

          const startMs = Date.parse(timestamp ?? '');
          const inherited =
            Boolean(meta.parentThreadId) ||
            Boolean(meta.forkedFrom) ||
            meta.historyStartOrdinal !== null && meta.historyStartOrdinal !== undefined;
          const cwdNormalized = cwd ? normalizeDirectory(cwd) : null;

          metaStatus =
            !id ||
            !cwd ||
            inherited ||
            !Number.isFinite(startMs) ||
            startMs < countingStartMs ||
            !allowedSet.has(cwdNormalized)
              ? 'reject'
              : 'accept';
        } else if (
          obj.type === 'event_msg' &&
          obj.payload !== null &&
          typeof obj.payload === 'object' &&
          obj.payload.type === 'token_count' &&
          metaStatus !== 'reject'
        ) {
          const info =
            obj.payload.info !== null && typeof obj.payload.info === 'object'
              ? obj.payload.info
              : null;
          const rawUsage =
            info &&
            info.total_token_usage !== null &&
            typeof info.total_token_usage === 'object' &&
            !Array.isArray(info.total_token_usage)
              ? info.total_token_usage
              : null;

          if (rawUsage !== null) {
            const hasUsageField = [
              'total_tokens',
              'input_tokens',
              'output_tokens',
              'cached_input_tokens',
              'reasoning_output_tokens',
            ].some((key) => rawUsage[key] !== undefined && rawUsage[key] !== null);

            if (hasUsageField) {
              let usage;
              try {
                usage = normalizeCodexUsage(rawUsage);
              } catch (error) {
                throw new Error(`Invalid Codex session usage: ${error.message}`);
              }

              if (greatestUsage === null || usage.totalTokens >= greatestUsage.totalTokens) {
                greatestUsage = usage;
              }
            }
          }
        }
      }
    }

    if (isLast) break;
  }

  if (metaStatus !== 'accept' || meta === null || greatestUsage === null) return null;
  return { id: meta.id, usage: greatestUsage };
}

/**
 * Read Codex session records for the verified project directories and counting window.
 * Duplicate session ids keep only the greatest cumulative usage; inherited/forked
 * histories and unrelated cwd values are excluded.
 */
export function readCodexUsage({
  codexHome,
  homeDir = os.homedir(),
  allowedDirectories = [],
  countingStartMs = COUNTING_START_MS,
}) {
  const files = collectCodexFiles({ codexHome, homeDir });
  const allowedSet = buildAllowedSet(allowedDirectories);
  const directoryCache = new Map();
  const normalizeDirectory = (directory) => {
    if (!directoryCache.has(directory)) {
      directoryCache.set(directory, normalizeExistingPath(directory));
    }
    return directoryCache.get(directory);
  };

  const bySessionId = new Map();

  for (const file of files) {
    const candidate = readCodexCandidate(
      file,
      allowedSet,
      countingStartMs,
      normalizeDirectory,
    );
    if (candidate === null) continue;

    const previous = bySessionId.get(candidate.id);
    if (
      previous === undefined ||
      candidate.usage.totalTokens > previous.usage.totalTokens
    ) {
      bySessionId.set(candidate.id, candidate);
    }
  }

  return [...bySessionId.values()].map((candidate) => candidate.usage);
}

export function collectTokenUsage({
  repoRoot,
  generatedAt,
  opencodeDb,
  codexHome,
  homeDir = os.homedir(),
  env = process.env,
}) {
  if (typeof repoRoot !== 'string' || repoRoot.length === 0) {
    throw new Error('A repository root is required to collect token usage.');
  }

  const resolvedRepo = normalizeExistingPath(repoRoot);
  const allowedDirectories = resolveAllowedDirectories(resolvedRepo);
  const home = homeDir || os.homedir();

  const envOpenCodeDb =
    env && typeof env.OPENCODE_DB === 'string' && env.OPENCODE_DB.trim() !== ''
      ? env.OPENCODE_DB
      : null;
  const envCodexHome =
    env && typeof env.CODEX_HOME === 'string' && env.CODEX_HOME.trim() !== ''
      ? env.CODEX_HOME
      : null;

  const resolvedOpenCodeDb =
    opencodeDb || envOpenCodeDb || path.join(home, '.local/share/opencode/opencode.db');
  const resolvedCodexHome = codexHome || envCodexHome || path.join(home, '.codex');

  const opencodeUsages = readOpenCodeUsage({
    dbPath: resolvedOpenCodeDb,
    allowedDirectories,
  });
  const codexUsages = readCodexUsage({
    codexHome: resolvedCodexHome,
    homeDir: home,
    allowedDirectories,
  });

  return buildTokenUsageData({
    generatedAt: normalizeGeneratedAt(generatedAt),
    usagesBySource: {
      opencode: opencodeUsages,
      codex: codexUsages,
    },
  });
}

export function readExistingTarget(targetPath) {
  try {
    const raw = fs.readFileSync(targetPath, 'utf8');
    return { exists: true, raw };
  } catch (error) {
    if (error && error.code === 'ENOENT') {
      return { exists: false, raw: '' };
    }
    throw new Error(`Failed to read existing token usage target: ${error.message}`);
  }
}

export function isExistingTokenUsageEmpty(raw) {
  if (typeof raw !== 'string') return false;
  if (raw.trim() === '') return true;

  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return false;
  }

  if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) return false;

  if (typeof parsed.totalTokens === 'number') {
    return parsed.totalTokens === 0;
  }

  if (Array.isArray(parsed.providers)) {
    return parsed.providers.every(
      (provider) =>
        provider !== null &&
        typeof provider === 'object' &&
        (typeof provider.tokens !== 'number' || provider.tokens === 0),
    );
  }

  if (Array.isArray(parsed.sources)) {
    return parsed.sources.every(
      (source) =>
        source !== null &&
        typeof source === 'object' &&
        (typeof source.totalTokens !== 'number' || source.totalTokens === 0),
    );
  }

  return false;
}

export function getLockPath(targetPath) {
  const directory = path.dirname(targetPath);
  const base = path.basename(targetPath).replace(/\.json$/i, '');
  return path.join(directory, `.${base}.lock`);
}

const sleepBuffer = new Int32Array(new SharedArrayBuffer(4));

function sleepSync(ms) {
  if (ms <= 0) return;
  Atomics.wait(sleepBuffer, 0, 0, ms);
}

/**
 * Acquire an exclusive lock file next to the target. Returns a handle with release(),
 * or null when another live process keeps the lock past the timeout.
 */
export function acquireLock(
  lockPath,
  { timeoutMs = 2000, staleMs = 60000, retryMs = 50 } = {},
) {
  fs.mkdirSync(path.dirname(lockPath), { recursive: true });
  const deadline = Date.now() + Math.max(0, timeoutMs);

  for (;;) {
    const token = `${process.pid}-${Date.now()}-${randomBytes(8).toString('hex')}`;
    let fd = null;
    try {
      fd = fs.openSync(lockPath, 'wx', 0o600);
    } catch (error) {
      if (!error || error.code !== 'EEXIST') throw error;
    }

    if (fd !== null) {
      try {
        fs.writeFileSync(
          fd,
          `${JSON.stringify({ token, pid: process.pid, createdAt: new Date().toISOString() })}\n`,
          'utf8',
        );
        fs.fsyncSync(fd);
      } catch (error) {
        try {
          fs.closeSync(fd);
        } catch {
          // ignore close errors
        }
        try {
          fs.unlinkSync(lockPath);
        } catch {
          // ignore cleanup errors
        }
        throw error;
      }
      try {
        fs.closeSync(fd);
      } catch (error) {
        try {
          fs.unlinkSync(lockPath);
        } catch {
          // ignore cleanup errors
        }
        throw error;
      }

      let released = false;
      return {
        lockPath,
        token,
        release() {
          if (released) return;
          released = true;
          try {
            const current = fs.readFileSync(lockPath, 'utf8');
            let parsed = null;
            try {
              parsed = JSON.parse(current);
            } catch {
              parsed = null;
            }
            if (parsed !== null && typeof parsed === 'object' && parsed.token === token) {
              fs.unlinkSync(lockPath);
            }
          } catch (error) {
            if (!error || error.code !== 'ENOENT') {
              // Never remove a lock we cannot verify as our own.
            }
          }
        },
      };
    }

    let removedStale = false;
    try {
      const stat = fs.statSync(lockPath);
      if (Date.now() - stat.mtimeMs > staleMs) {
        try {
          fs.unlinkSync(lockPath);
          removedStale = true;
        } catch (error) {
          if (!error || error.code !== 'ENOENT') throw error;
        }
      }
    } catch (error) {
      if (error && error.code === 'ENOENT') {
        removedStale = true;
      } else if (error && error.code !== 'EPERM') {
        throw error;
      }
    }

    if (removedStale) continue;

    const remaining = deadline - Date.now();
    if (remaining <= 0) return null;
    sleepSync(Math.min(Math.max(1, retryMs), remaining));
  }
}

export function writeFileAtomic(targetPath, content) {
  const directory = path.dirname(targetPath);
  fs.mkdirSync(directory, { recursive: true });

  const tempPath = path.join(
    directory,
    `.${path.basename(targetPath)}.${process.pid}.${randomBytes(6).toString('hex')}.tmp`,
  );

  let fd = null;
  let renamed = false;
  try {
    fd = fs.openSync(tempPath, 'wx', 0o644);
    fs.writeFileSync(fd, content, 'utf8');
    fs.fsyncSync(fd);
    fs.closeSync(fd);
    fd = null;
    fs.renameSync(tempPath, targetPath);
    renamed = true;
  } finally {
    if (fd !== null) {
      try {
        fs.closeSync(fd);
      } catch {
        // ignore cleanup errors
      }
    }
    if (!renamed) {
      try {
        fs.unlinkSync(tempPath);
      } catch {
        // ignore cleanup errors
      }
    }
  }
}
