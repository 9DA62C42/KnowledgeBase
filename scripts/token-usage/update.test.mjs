import assert from 'node:assert/strict';
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import process from 'node:process';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

import {
  COUNTING_START,
  COUNTING_START_LOCAL,
  COUNTING_START_MS,
  acquireLock,
  getLockPath,
} from './lib.mjs';

const CLI_PATH = fileURLToPath(new URL('./update.mjs', import.meta.url));
const INSTALLER_PATH = fileURLToPath(new URL('../install-git-hooks.mjs', import.meta.url));
const HOOK_SOURCE_PATH = fileURLToPath(new URL('../git-hooks/pre-commit', import.meta.url));
const SCRIPTS_DIR = path.dirname(CLI_PATH);

const NOW = '2026-12-27T08:30:00Z';

const TOP_LEVEL_KEYS = [
  'schemaVersion',
  'scope',
  'unit',
  'countingStart',
  'countingStartLocal',
  'generatedAt',
  'methodologyVersion',
  'sources',
  'totalSessions',
  'totalTokens',
];

const SOURCE_KEYS = [
  'id',
  'label',
  'sessions',
  'inputTokens',
  'cachedInputTokens',
  'outputTokens',
  'reasoningTokens',
  'totalTokens',
];

const OPENCODE_COLUMNS = [
  'id',
  'parent_id',
  'fork_session_id',
  'slug',
  'directory',
  'title',
  'model',
  'tokens_input',
  'tokens_output',
  'tokens_reasoning',
  'tokens_cache_read',
  'tokens_cache_write',
  'time_created',
  'time_updated',
];

function makeTempRoot() {
  return fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'kb-token-usage-test-')));
}

function makeHome(tmp) {
  const home = path.join(tmp, 'home');
  fs.mkdirSync(home, { recursive: true });
  return home;
}

function makeEnv(tmp, overrides = {}) {
  const home = makeHome(tmp);
  return {
    ...process.env,
    HOME: home,
    USERPROFILE: home,
    OPENCODE_DB: '',
    CODEX_HOME: '',
    TOKEN_USAGE_TARGET: '',
    TOKEN_USAGE_NOW: '',
    ...overrides,
  };
}

function createOpenCodeDb(dbPath, rows = [], extraSql = '') {
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new DatabaseSync(dbPath);
  try {
    db.exec(`CREATE TABLE session_v2 (
      id TEXT PRIMARY KEY,
      parent_id TEXT,
      fork_session_id TEXT,
      slug TEXT,
      directory TEXT,
      title TEXT,
      model TEXT,
      tokens_input INTEGER,
      tokens_output INTEGER,
      tokens_reasoning INTEGER,
      tokens_cache_read INTEGER,
      tokens_cache_write INTEGER,
      time_created INTEGER,
      time_updated INTEGER
    )`);
    insertOpenCodeRowsWithDb(db, rows);
    if (extraSql) db.exec(extraSql);
  } finally {
    db.close();
  }
}

function insertOpenCodeRowsWithDb(db, rows) {
  const placeholders = OPENCODE_COLUMNS.map(() => '?').join(', ');
  const statement = db.prepare(
    `INSERT INTO session_v2 (${OPENCODE_COLUMNS.join(', ')}) VALUES (${placeholders})`,
  );
  for (const row of rows) {
    statement.run(
      row.id,
      row.parent_id ?? null,
      row.fork_session_id ?? null,
      row.slug ?? null,
      row.directory,
      row.title ?? null,
      row.model ?? null,
      row.tokens_input ?? null,
      row.tokens_output ?? null,
      row.tokens_reasoning ?? null,
      row.tokens_cache_read ?? null,
      row.tokens_cache_write ?? null,
      row.time_created,
      row.time_updated ?? row.time_created,
    );
  }
}

function insertOpenCodeRows(dbPath, rows) {
  const db = new DatabaseSync(dbPath);
  try {
    insertOpenCodeRowsWithDb(db, rows);
  } finally {
    db.close();
  }
}

function writeCodexSession(
  codexHome,
  relativePath,
  {
    id,
    cwd,
    timestamp,
    parent_thread_id,
    forked_from,
    fork_from,
    subagent_history_start_ordinal,
    metaExtra,
    tokenEvents = [],
    extraLines = [],
  },
) {
  const fullPath = path.join(codexHome, relativePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });

  const payload = {
    id,
    cwd,
    timestamp,
    ...(parent_thread_id !== undefined ? { parent_thread_id } : {}),
    ...(forked_from !== undefined ? { forked_from } : {}),
    ...(fork_from !== undefined ? { fork_from } : {}),
    ...(subagent_history_start_ordinal !== undefined
      ? { subagent_history_start_ordinal }
      : {}),
    ...(metaExtra ?? {}),
  };

  const lines = [JSON.stringify({ timestamp, type: 'session_meta', payload })];

  for (const event of tokenEvents) {
    const usage = {
      input_tokens: event.input ?? 0,
      cached_input_tokens: event.cached ?? 0,
      output_tokens: event.output ?? 0,
      reasoning_output_tokens: event.reasoning ?? 0,
    };
    if (!event.omitTotal) {
      usage.total_tokens = event.total ?? (event.input ?? 0) + (event.output ?? 0);
    }
    lines.push(
      JSON.stringify({
        timestamp: event.timestamp ?? timestamp,
        type: 'event_msg',
        payload: { type: 'token_count', info: { total_token_usage: usage } },
      }),
    );
  }

  lines.push(...extraLines);
  fs.writeFileSync(fullPath, `${lines.join('\n')}\n`);
  return fullPath;
}

function createProjectFixture(tmp, name = 'repo') {
  const repo = path.join(tmp, name);
  fs.mkdirSync(path.join(repo, 'src', 'data'), { recursive: true });
  const codexHome = path.join(tmp, 'codex');
  fs.mkdirSync(path.join(codexHome, 'sessions'), { recursive: true });
  fs.mkdirSync(path.join(codexHome, 'archived_sessions'), { recursive: true });
  const dbPath = path.join(tmp, 'opencode.db');
  return { repo, codexHome, dbPath };
}

function runCli({
  repo,
  target,
  now = NOW,
  args = [],
  env,
  cwd,
}) {
  const cliArgs = [CLI_PATH];
  if (repo) cliArgs.push('--repo', repo);
  if (target) cliArgs.push('--target', target);
  if (now !== null && now !== undefined) cliArgs.push('--now', now);
  cliArgs.push(...args);
  return spawnSync(process.execPath, cliArgs, {
    cwd: cwd ?? repo ?? process.cwd(),
    env,
    encoding: 'utf8',
  });
}

function spawnCliAsync(args, env, cwd) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [CLI_PATH, ...args], {
      cwd,
      env,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (chunk) => {
      stdout += chunk;
    });
    child.stderr.on('data', (chunk) => {
      stderr += chunk;
    });
    child.on('error', reject);
    child.on('close', (status) => resolve({ status, stdout, stderr }));
  });
}

function makeSource(
  id,
  label,
  sessions,
  inputTokens,
  cachedInputTokens,
  outputTokens,
  reasoningTokens,
) {
  return {
    id,
    label,
    sessions,
    inputTokens,
    cachedInputTokens,
    outputTokens,
    reasoningTokens,
    totalTokens: inputTokens + outputTokens,
  };
}

function makeExpectedData(generatedAt, sources) {
  return {
    schemaVersion: 2,
    scope: 'project-attributed',
    unit: 'tokens',
    countingStart: COUNTING_START,
    countingStartLocal: COUNTING_START_LOCAL,
    generatedAt,
    methodologyVersion: 1,
    sources,
    totalSessions: sources.reduce((sum, source) => sum + source.sessions, 0),
    totalTokens: sources.reduce((sum, source) => sum + source.totalTokens, 0),
  };
}

function assertExactKeySet(object, keys, context) {
  assert.deepEqual(
    Object.keys(object).sort(),
    [...keys].sort(),
    `${context} keys must match the exact schema`,
  );
}

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function listDataFiles(repo) {
  const dataDir = path.join(repo, 'src', 'data');
  if (!fs.existsSync(dataDir)) return [];
  return fs.readdirSync(dataDir).sort();
}

test('repeated execution is idempotent with fixed generatedAt', () => {
  const tmp = makeTempRoot();
  try {
    const { repo, codexHome, dbPath } = createProjectFixture(tmp);
    createOpenCodeDb(dbPath, [
      {
        id: 's1',
        directory: repo,
        time_created: COUNTING_START_MS,
        tokens_input: 100,
        tokens_output: 20,
        tokens_reasoning: 5,
        tokens_cache_read: 10,
        tokens_cache_write: 5,
      },
      {
        id: 's2',
        directory: repo,
        time_created: COUNTING_START_MS + 1000,
        tokens_input: 7,
        tokens_output: 1,
        tokens_reasoning: 0,
        tokens_cache_read: 2,
        tokens_cache_write: 0,
      },
    ]);
    writeCodexSession(codexHome, 'sessions/2026/12/27/rollout-main.jsonl', {
      id: 'cx-main',
      cwd: repo,
      timestamp: '2026-12-25T03:00:00Z',
      tokenEvents: [{ input: 30, cached: 4, output: 10, reasoning: 2, total: 40 }],
    });

    const env = makeEnv(tmp, { OPENCODE_DB: dbPath, CODEX_HOME: codexHome });
    const target = path.join(repo, 'src', 'data', 'ai-token-usage.json');
    const expected = makeExpectedData(NOW, [
      makeSource('opencode', 'OpenCode', 2, 124, 12, 26, 5),
      makeSource('codex', 'Codex', 1, 30, 4, 10, 2),
    ]);

    const first = runCli({ repo, env });
    assert.equal(first.status, 0, first.stderr);
    const firstRaw = fs.readFileSync(target, 'utf8');
    assert.equal(firstRaw, `${JSON.stringify(expected, null, 2)}\n`);
    assert.deepEqual(readJson(target), expected);
    assertExactKeySet(readJson(target), TOP_LEVEL_KEYS, 'top-level');

    const second = runCli({ repo, env });
    assert.equal(second.status, 0, second.stderr);
    const secondRaw = fs.readFileSync(target, 'utf8');
    assert.equal(secondRaw, firstRaw);
    assert.deepEqual(readJson(target), expected);
    assert.deepEqual(listDataFiles(repo), ['ai-token-usage.json']);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('empty records produce a valid empty summary and create the target', () => {
  const tmp = makeTempRoot();
  try {
    const repo = path.join(tmp, 'repo');
    fs.mkdirSync(repo, { recursive: true });
    const home = makeHome(tmp);
    const dbPath = path.join(home, '.local', 'share', 'opencode', 'opencode.db');
    createOpenCodeDb(dbPath, []);
    fs.mkdirSync(path.join(home, '.codex', 'sessions'), { recursive: true });
    fs.mkdirSync(path.join(home, '.codex', 'archived_sessions'), { recursive: true });

    const env = makeEnv(tmp);
    const target = path.join(repo, 'src', 'data', 'ai-token-usage.json');
    const result = runCli({ repo, env });
    assert.equal(result.status, 0, result.stderr);

    const expected = makeExpectedData(NOW, []);
    const raw = fs.readFileSync(target, 'utf8');
    assert.equal(raw, `${JSON.stringify(expected, null, 2)}\n`);
    assert.deepEqual(readJson(target), expected);
    assert.equal(expected.totalSessions, 0);
    assert.equal(expected.totalTokens, 0);
    assertExactKeySet(readJson(target), TOP_LEVEL_KEYS, 'top-level');
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('corrupt or missing sources fail safely and preserve existing target bytes', () => {
  const tmp = makeTempRoot();
  try {
    const { repo, codexHome, dbPath } = createProjectFixture(tmp);
    const env = makeEnv(tmp, { OPENCODE_DB: dbPath, CODEX_HOME: codexHome });
    const target = path.join(repo, 'src', 'data', 'ai-token-usage.json');
    const existingBytes = `${JSON.stringify(
      makeExpectedData(NOW, [makeSource('opencode', 'OpenCode', 3, 123, 4, 56, 7)]),
      null,
      2,
    )}\n`;
    fs.writeFileSync(target, existingBytes);

    // Present but corrupt SQLite file is a fatal read error.
    fs.writeFileSync(dbPath, 'this is definitely not a SQLite database');
    const corrupt = runCli({ repo, env });
    assert.notEqual(corrupt.status, 0);
    assert.equal(fs.readFileSync(target, 'utf8'), existingBytes);
    assert.deepEqual(listDataFiles(repo), ['ai-token-usage.json']);

    // Valid SQLite file with missing required schema is also fatal.
    fs.rmSync(dbPath, { force: true });
    const db = new DatabaseSync(dbPath);
    db.exec('CREATE TABLE unrelated (id TEXT)');
    db.close();
    const missingSchema = runCli({ repo, env });
    assert.notEqual(missingSchema.status, 0);
    assert.equal(fs.readFileSync(target, 'utf8'), existingBytes);

    // Missing source with an existing non-empty target is refused without --allow-empty.
    fs.rmSync(dbPath, { force: true });
    const refused = runCli({ repo, env });
    assert.notEqual(refused.status, 0);
    assert.equal(fs.readFileSync(target, 'utf8'), existingBytes);

    // Explicit --allow-empty permits replacing it with the empty schema.
    const allowed = runCli({ repo, env, args: ['--allow-empty'] });
    assert.equal(allowed.status, 0, allowed.stderr);
    const emptyExpected = makeExpectedData(NOW, []);
    assert.deepEqual(readJson(target), emptyExpected);

    // With the target already empty, an empty result is allowed without --allow-empty.
    const repeatedEmpty = runCli({ repo, env });
    assert.equal(repeatedEmpty.status, 0, repeatedEmpty.stderr);
    assert.deepEqual(readJson(target), emptyExpected);

    // Unreadable Codex session file is fatal and preserves prior target bytes.
    if (typeof process.getuid !== 'function' || process.getuid() !== 0) {
      createOpenCodeDb(dbPath, []);
      fs.writeFileSync(target, existingBytes);
      const unreadable = writeCodexSession(codexHome, 'sessions/2026/12/27/unreadable.jsonl', {
        id: 'cx-unreadable',
        cwd: repo,
        timestamp: '2026-12-25T03:00:00Z',
        tokenEvents: [{ input: 1, output: 1, total: 2 }],
      });
      fs.chmodSync(unreadable, 0o000);
      try {
        const denied = runCli({ repo, env });
        assert.notEqual(denied.status, 0);
        assert.equal(fs.readFileSync(target, 'utf8'), existingBytes);
      } finally {
        fs.chmodSync(unreadable, 0o644);
      }
    }

    // The failed runs must not leave lock or temp files behind.
    assert.deepEqual(listDataFiles(repo), ['ai-token-usage.json']);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('dedupe, cumulative events, filters, and subset mappings are exact', () => {
  const tmp = makeTempRoot();
  try {
    const { repo, codexHome, dbPath } = createProjectFixture(tmp);
    const otherDir = path.join(tmp, 'other-project');
    fs.mkdirSync(otherDir, { recursive: true });

    createOpenCodeDb(dbPath, [
      {
        id: 'oc-a',
        directory: repo,
        time_created: COUNTING_START_MS,
        tokens_input: 100,
        tokens_output: 50,
        tokens_reasoning: 20,
        tokens_cache_read: 30,
        tokens_cache_write: 10,
      },
      {
        id: 'oc-b',
        parent_id: 'oc-a',
        directory: repo,
        time_created: COUNTING_START_MS + 1000,
        tokens_input: 1,
        tokens_output: 2,
        tokens_reasoning: 3,
        tokens_cache_read: 4,
        tokens_cache_write: 5,
      },
      {
        id: 'oc-zero',
        directory: repo,
        time_created: COUNTING_START_MS + 2000,
        tokens_input: null,
        tokens_output: null,
        tokens_reasoning: null,
        tokens_cache_read: null,
        tokens_cache_write: null,
      },
      {
        id: 'oc-old',
        directory: repo,
        time_created: COUNTING_START_MS - 1,
        tokens_input: 99999,
        tokens_output: 99999,
        tokens_reasoning: 0,
        tokens_cache_read: 0,
        tokens_cache_write: 0,
      },
      {
        id: 'oc-fork',
        fork_session_id: 'oc-a',
        directory: repo,
        time_created: COUNTING_START_MS + 3000,
        tokens_input: 88888,
        tokens_output: 88888,
        tokens_reasoning: 0,
        tokens_cache_read: 0,
        tokens_cache_write: 0,
      },
      {
        id: 'oc-other',
        directory: otherDir,
        time_created: COUNTING_START_MS + 4000,
        tokens_input: 77777,
        tokens_output: 77777,
        tokens_reasoning: 0,
        tokens_cache_read: 0,
        tokens_cache_write: 0,
      },
    ]);

    // Greatest cumulative duplicate lives in sessions/ (archived_sessions sorts first).
    writeCodexSession(codexHome, 'archived_sessions/2030/rollout-duplicate.jsonl', {
      id: 'cx-main',
      cwd: repo,
      timestamp: '2026-12-25T03:05:00Z',
      tokenEvents: [
        { input: 20, cached: 0, output: 5, reasoning: 0, total: 25 },
        { input: 60, cached: 10, output: 15, reasoning: 2, total: 75 },
      ],
    });
    writeCodexSession(codexHome, 'sessions/2026/12/27/rollout-main.jsonl', {
      id: 'cx-main',
      cwd: repo,
      timestamp: '2026-12-25T03:00:00Z',
      tokenEvents: [
        { input: 20, cached: 5, output: 10, reasoning: 2, total: 30 },
        { input: 100, cached: 20, output: 30, reasoning: 7, total: 130 },
      ],
      extraLines: [
        '{ this is malformed json token_count',
        JSON.stringify({
          timestamp: '2026-12-25T03:01:00Z',
          type: 'event_msg',
          payload: { type: 'token_count', info: {} },
        }),
      ],
    });

    writeCodexSession(codexHome, 'sessions/2026/12/27/rollout-no-total.jsonl', {
      id: 'cx-missing-total',
      cwd: repo,
      timestamp: '2026-12-25T03:10:00Z',
      tokenEvents: [
        { input: 10, cached: 2, output: 4, reasoning: 1, omitTotal: true },
      ],
    });

    writeCodexSession(codexHome, 'sessions/2026/12/27/inherited-parent.jsonl', {
      id: 'cx-parent',
      cwd: repo,
      timestamp: '2026-12-25T03:00:00Z',
      parent_thread_id: 'cx-root',
      tokenEvents: [{ input: 5000, output: 5000, total: 10000 }],
    });
    writeCodexSession(codexHome, 'sessions/2026/12/27/inherited-forked.jsonl', {
      id: 'cx-forked',
      cwd: repo,
      timestamp: '2026-12-25T03:00:00Z',
      forked_from: 'cx-main',
      tokenEvents: [{ input: 5000, output: 5000, total: 10000 }],
    });
    writeCodexSession(codexHome, 'sessions/2026/12/27/inherited-fork-from.jsonl', {
      id: 'cx-fork-from',
      cwd: repo,
      timestamp: '2026-12-25T03:00:00Z',
      fork_from: 'cx-main',
      tokenEvents: [{ input: 5000, output: 5000, total: 10000 }],
    });
    writeCodexSession(codexHome, 'sessions/2026/12/27/inherited-subagent.jsonl', {
      id: 'cx-subagent',
      cwd: repo,
      timestamp: '2026-12-25T03:00:00Z',
      subagent_history_start_ordinal: 0,
      tokenEvents: [{ input: 5000, output: 5000, total: 10000 }],
    });
    writeCodexSession(codexHome, 'sessions/2026/12/27/outside-cwd.jsonl', {
      id: 'cx-outside',
      cwd: otherDir,
      timestamp: '2026-12-25T03:00:00Z',
      tokenEvents: [{ input: 6000, output: 6000, total: 12000 }],
    });
    writeCodexSession(codexHome, 'sessions/2026/12/27/too-old.jsonl', {
      id: 'cx-old',
      cwd: repo,
      timestamp: '2026-12-25T02:51:59Z',
      tokenEvents: [{ input: 7000, output: 7000, total: 14000 }],
    });

    const env = makeEnv(tmp, { OPENCODE_DB: dbPath, CODEX_HOME: codexHome });
    const target = path.join(repo, 'src', 'data', 'ai-token-usage.json');
    const result = runCli({ repo, env });
    assert.equal(result.status, 0, result.stderr);

    const expected = makeExpectedData(NOW, [
      // 3 sessions: 150 input (34 cached) + 75 output (23 reasoning) = 225 total.
      makeSource('opencode', 'OpenCode', 3, 150, 34, 75, 23),
      // 2 unique sessions: 110 input (22 cached) + 34 output (8 reasoning) = 144 total.
      makeSource('codex', 'Codex', 2, 110, 22, 34, 8),
    ]);
    const data = readJson(target);
    assert.deepEqual(data, expected);
    assert.equal(data.totalSessions, 5);
    assert.equal(data.totalTokens, 369);

    const opencode = data.sources.find((source) => source.id === 'opencode');
    const codex = data.sources.find((source) => source.id === 'codex');
    assert.equal(opencode.totalTokens, 100 + 50 + 20 + 30 + 10 + 1 + 2 + 3 + 4 + 5);
    assert.equal(opencode.totalTokens, opencode.inputTokens + opencode.outputTokens);
    assert.equal(codex.totalTokens, 130 + 14);
    assert.equal(codex.totalTokens, codex.inputTokens + codex.outputTokens);
    assert.deepEqual(data.sources.map((source) => source.id), ['opencode', 'codex']);
    for (const source of data.sources) {
      assertExactKeySet(source, SOURCE_KEYS, `source ${source.id}`);
    }
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('incremental update adds only new sessions without duplicating previous totals', () => {
  const tmp = makeTempRoot();
  try {
    const { repo, codexHome, dbPath } = createProjectFixture(tmp);
    createOpenCodeDb(dbPath, [
      {
        id: 'oc-first',
        directory: repo,
        time_created: COUNTING_START_MS,
        tokens_input: 60,
        tokens_output: 40,
        tokens_reasoning: 0,
        tokens_cache_read: 0,
        tokens_cache_write: 0,
      },
    ]);
    writeCodexSession(codexHome, 'sessions/2026/12/27/first.jsonl', {
      id: 'cx-first',
      cwd: repo,
      timestamp: '2026-12-25T03:00:00Z',
      tokenEvents: [{ input: 10, cached: 0, output: 5, reasoning: 0, total: 15 }],
    });

    const env = makeEnv(tmp, { OPENCODE_DB: dbPath, CODEX_HOME: codexHome });
    const target = path.join(repo, 'src', 'data', 'ai-token-usage.json');

    const first = runCli({ repo, env });
    assert.equal(first.status, 0, first.stderr);
    const firstData = readJson(target);
    assert.equal(firstData.totalSessions, 2);
    assert.equal(firstData.totalTokens, 115);

    insertOpenCodeRows(dbPath, [
      {
        id: 'oc-second',
        directory: repo,
        time_created: COUNTING_START_MS + 1000,
        tokens_input: 20,
        tokens_output: 10,
        tokens_reasoning: 2,
        tokens_cache_read: 5,
        tokens_cache_write: 0,
      },
    ]);
    writeCodexSession(codexHome, 'sessions/2026/12/27/second.jsonl', {
      id: 'cx-second',
      cwd: repo,
      timestamp: '2026-12-25T03:05:00Z',
      tokenEvents: [{ input: 30, cached: 5, output: 20, reasoning: 4, total: 50 }],
    });

    const second = runCli({ repo, env, now: '2026-12-27T09:00:00Z' });
    assert.equal(second.status, 0, second.stderr);
    const expected = makeExpectedData('2026-12-27T09:00:00Z', [
      makeSource('opencode', 'OpenCode', 2, 85, 5, 52, 2),
      makeSource('codex', 'Codex', 2, 40, 5, 25, 4),
    ]);
    const secondData = readJson(target);
    assert.deepEqual(secondData, expected);
    assert.equal(secondData.totalSessions, 4);
    assert.equal(secondData.totalTokens, 115 + 37 + 50);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('sensitive titles, ids, paths, messages, and secrets never reach public JSON', () => {
  const tmp = makeTempRoot();
  try {
    const repo = path.join(tmp, 'repo-SECRET_PATH_COMPONENT');
    fs.mkdirSync(path.join(repo, 'src', 'data'), { recursive: true });
    const codexHome = path.join(tmp, 'codex');
    fs.mkdirSync(path.join(codexHome, 'sessions'), { recursive: true });
    fs.mkdirSync(path.join(codexHome, 'archived_sessions'), { recursive: true });
    const dbPath = path.join(tmp, 'opencode.db');

    const secrets = [
      'ses_SECRET_OPENCODE_ID_123',
      'cx_SECRET_CODEX_ID_456',
      'SECRET_TITLE_q7',
      'SECRET_SLUG_k9',
      'SECRET_MODEL_m2',
      'SECRET_MESSAGE_CONTENT_z1',
      'SECRET_CODEX_PROMPT_w3',
      'SECRET_CODEX_INSTRUCTIONS_n8',
      'alice.secret@example.com',
      'hunter2-SECRET-PASSWORD',
      'https://example.com/callback?token=SECRET_URL_TOKEN',
      'SECRET_URL_TOKEN',
      'SECRET_PATH_COMPONENT',
      repo,
      tmp,
    ];

    createOpenCodeDb(
      dbPath,
      [
        {
          id: 'ses_SECRET_OPENCODE_ID_123',
          directory: repo,
          slug: 'SECRET_SLUG_k9',
          title: 'SECRET_TITLE_q7',
          model: 'SECRET_MODEL_m2',
          time_created: COUNTING_START_MS,
          tokens_input: 11,
          tokens_output: 7,
          tokens_reasoning: 1,
          tokens_cache_read: 2,
          tokens_cache_write: 1,
        },
      ],
      `CREATE TABLE session_message (id TEXT, session_id TEXT, content TEXT);
       INSERT INTO session_message VALUES (
         'msg-1',
         'ses_SECRET_OPENCODE_ID_123',
         'SECRET_MESSAGE_CONTENT_z1 alice.secret@example.com hunter2-SECRET-PASSWORD https://example.com/callback?token=SECRET_URL_TOKEN'
       );`,
    );

    writeCodexSession(codexHome, 'sessions/2026/12/27/private.jsonl', {
      id: 'cx_SECRET_CODEX_ID_456',
      cwd: repo,
      timestamp: '2026-12-25T03:00:00Z',
      metaExtra: {
        instructions: 'SECRET_CODEX_INSTRUCTIONS_n8',
        originator: 'SECRET_ORIGINATOR_ORIGIN',
      },
      tokenEvents: [{ input: 5, cached: 1, output: 3, reasoning: 1, total: 8 }],
      extraLines: [
        JSON.stringify({
          timestamp: '2026-12-25T03:00:01Z',
          type: 'response_item',
          payload: {
            content:
              'SECRET_CODEX_PROMPT_w3 mentions token_count and session_meta and alice.secret@example.com https://example.com/callback?token=SECRET_URL_TOKEN',
          },
        }),
        JSON.stringify({
          timestamp: '2026-12-25T03:00:02Z',
          type: 'event_msg',
          payload: {
            type: 'user_message',
            message: 'SECRET_CODEX_PROMPT_w3 hunter2-SECRET-PASSWORD',
          },
        }),
      ],
    });

    const env = makeEnv(tmp, { OPENCODE_DB: dbPath, CODEX_HOME: codexHome });
    const target = path.join(repo, 'src', 'data', 'ai-token-usage.json');
    const result = runCli({ repo, env });
    assert.equal(result.status, 0, result.stderr);

    const raw = fs.readFileSync(target, 'utf8');
    for (const secret of secrets) {
      assert.ok(!raw.includes(secret), `public JSON must not contain private value`);
    }
    assert.ok(!raw.includes('http'));
    assert.ok(!raw.includes('@'));

    const data = JSON.parse(raw);
    assertExactKeySet(data, TOP_LEVEL_KEYS, 'top-level');
    for (const source of data.sources) {
      assertExactKeySet(source, SOURCE_KEYS, `source ${source.id}`);
    }
    assert.deepEqual(
      data,
      makeExpectedData(NOW, [
        makeSource('opencode', 'OpenCode', 1, 14, 2, 8, 1),
        makeSource('codex', 'Codex', 1, 5, 1, 3, 1),
      ]),
    );
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('concurrent updates serialize or skip safely and locks clean up', async () => {
  const tmp = makeTempRoot();
  try {
    const { repo, codexHome, dbPath } = createProjectFixture(tmp);
    createOpenCodeDb(dbPath, [
      {
        id: 'oc-concurrent',
        directory: repo,
        time_created: COUNTING_START_MS,
        tokens_input: 80,
        tokens_output: 40,
        tokens_reasoning: 0,
        tokens_cache_read: 0,
        tokens_cache_write: 0,
      },
    ]);
    writeCodexSession(codexHome, 'sessions/2026/12/27/concurrent.jsonl', {
      id: 'cx-concurrent',
      cwd: repo,
      timestamp: '2026-12-25T03:00:00Z',
      tokenEvents: [{ input: 20, cached: 0, output: 10, reasoning: 0, total: 30 }],
    });

    const env = makeEnv(tmp, { OPENCODE_DB: dbPath, CODEX_HOME: codexHome });
    const target = path.join(repo, 'src', 'data', 'ai-token-usage.json');
    const args = ['--repo', repo, '--target', target, '--now', NOW, '--quiet'];

    const [first, second] = await Promise.all([
      spawnCliAsync(args, env, repo),
      spawnCliAsync(args, env, repo),
    ]);
    assert.equal(first.status, 0, first.stderr);
    assert.equal(second.status, 0, second.stderr);

    const expected = makeExpectedData(NOW, [
      makeSource('opencode', 'OpenCode', 1, 80, 0, 40, 0),
      makeSource('codex', 'Codex', 1, 20, 0, 10, 0),
    ]);
    assert.deepEqual(readJson(target), expected);
    assert.deepEqual(listDataFiles(repo), ['ai-token-usage.json']);

    const lockPath = getLockPath(target);
    assert.equal(path.basename(lockPath), '.ai-token-usage.lock');
    assert.equal(fs.existsSync(lockPath), false);

    const handle = acquireLock(lockPath, { timeoutMs: 50, retryMs: 10 });
    assert.ok(handle !== null);
    assert.equal(fs.existsSync(lockPath), true);
    assert.equal(acquireLock(lockPath, { timeoutMs: 60, retryMs: 10 }), null);
    handle.release();
    assert.equal(fs.existsSync(lockPath), false);

    // Stale locks older than staleMs are cleared and replaced.
    fs.writeFileSync(lockPath, '{"token":"stale-owner"}\n');
    const staleTime = new Date(Date.now() - 120000);
    fs.utimesSync(lockPath, staleTime, staleTime);
    const staleHandle = acquireLock(lockPath, { staleMs: 60000, timeoutMs: 100 });
    assert.ok(staleHandle !== null);
    assert.equal(fs.existsSync(lockPath), true);
    staleHandle.release();
    assert.equal(fs.existsSync(lockPath), false);

    // Failed CLI runs also release the lock and leave no temp files.
    const preserved = fs.readFileSync(target, 'utf8');
    fs.writeFileSync(dbPath, 'corrupt sqlite bytes');
    const failed = runCli({ repo, target, env });
    assert.notEqual(failed.status, 0);
    assert.equal(fs.readFileSync(target, 'utf8'), preserved);
    assert.equal(fs.existsSync(lockPath), false);
    assert.deepEqual(listDataFiles(repo), ['ai-token-usage.json']);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('includes sessions attributed to Git worktrees and excludes unrelated directories', () => {
  const tmp = makeTempRoot();
  try {
    const mainRepo = path.join(tmp, 'main-repo');
    fs.mkdirSync(path.join(mainRepo, 'src', 'data'), { recursive: true });
    const gitEnv = makeEnv(tmp);
    execFileSync('git', ['init', '-q'], { cwd: mainRepo, env: gitEnv, stdio: 'ignore' });
    fs.writeFileSync(path.join(mainRepo, 'README.md'), 'fixture\n');
    execFileSync(
      'git',
      [
        '-c',
        'user.name=Fixture',
        '-c',
        'user.email=fixture@example.invalid',
        'add',
        'README.md',
      ],
      { cwd: mainRepo, env: gitEnv, stdio: 'ignore' },
    );
    execFileSync(
      'git',
      [
        '-c',
        'user.name=Fixture',
        '-c',
        'user.email=fixture@example.invalid',
        'commit',
        '-q',
        '-m',
        'fixture',
      ],
      { cwd: mainRepo, env: gitEnv, stdio: 'ignore' },
    );

    const worktree = path.join(tmp, 'linked-worktree');
    execFileSync('git', ['worktree', 'add', '--detach', '-q', worktree], {
      cwd: mainRepo,
      env: gitEnv,
      stdio: 'ignore',
    });
    const realWorktree = fs.realpathSync(worktree);
    const unrelated = path.join(tmp, 'unrelated');
    fs.mkdirSync(unrelated, { recursive: true });

    const codexHome = path.join(tmp, 'codex');
    fs.mkdirSync(path.join(codexHome, 'sessions'), { recursive: true });
    const dbPath = path.join(tmp, 'opencode.db');
    createOpenCodeDb(dbPath, [
      {
        id: 'oc-main',
        directory: mainRepo,
        time_created: COUNTING_START_MS,
        tokens_input: 10,
        tokens_output: 1,
        tokens_reasoning: 0,
        tokens_cache_read: 0,
        tokens_cache_write: 0,
      },
      {
        id: 'oc-worktree',
        directory: realWorktree,
        time_created: COUNTING_START_MS + 1000,
        tokens_input: 20,
        tokens_output: 2,
        tokens_reasoning: 0,
        tokens_cache_read: 0,
        tokens_cache_write: 0,
      },
      {
        id: 'oc-unrelated',
        directory: unrelated,
        time_created: COUNTING_START_MS + 2000,
        tokens_input: 999,
        tokens_output: 999,
        tokens_reasoning: 0,
        tokens_cache_read: 0,
        tokens_cache_write: 0,
      },
    ]);

    const env = makeEnv(tmp, { OPENCODE_DB: dbPath, CODEX_HOME: codexHome });
    const target = path.join(tmp, 'out.json');
    const result = runCli({ repo: mainRepo, target, env });
    assert.equal(result.status, 0, result.stderr);

    assert.deepEqual(
      readJson(target),
      makeExpectedData(NOW, [makeSource('opencode', 'OpenCode', 2, 30, 0, 3, 0)]),
    );
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('Git hook installer and non-blocking pre-commit hook work in a temp repo', () => {
  const tmp = makeTempRoot();
  const hookSource = fs.readFileSync(HOOK_SOURCE_PATH, 'utf8');
  try {
    assert.ok(!hookSource.includes('/Users/'), 'hook must not contain personal absolute paths');
    assert.ok(!hookSource.includes('npm '), 'hook must not depend on npm');

    const gitRepo = path.join(tmp, 'git-repo');
    fs.mkdirSync(gitRepo, { recursive: true });
    const gitEnv = makeEnv(tmp);
    execFileSync('git', ['init', '-q'], { cwd: gitRepo, env: gitEnv, stdio: 'ignore' });

    const install = spawnSync(process.execPath, [INSTALLER_PATH], {
      cwd: gitRepo,
      env: gitEnv,
      encoding: 'utf8',
    });
    assert.equal(install.status, 0, install.stderr);
    const hookPath = path.join(gitRepo, '.git', 'hooks', 'pre-commit');
    assert.ok(install.stdout.includes(hookPath));
    assert.equal(fs.existsSync(hookPath), true);
    assert.ok((fs.statSync(hookPath).mode & 0o111) !== 0);
    assert.equal(fs.readFileSync(hookPath, 'utf8'), hookSource);

    // Missing update script: hook reports a note and still exits 0 (commit allowed).
    const failingHook = spawnSync(hookPath, [], {
      cwd: gitRepo,
      env: gitEnv,
      encoding: 'utf8',
    });
    assert.equal(failingHook.status, 0, failingHook.stderr);
    assert.ok(failingHook.stderr.includes('existing token data was kept'));

    // Installer outside a Git repository reports a clear error.
    const nonGit = path.join(tmp, 'not-a-repo');
    fs.mkdirSync(nonGit, { recursive: true });
    const failedInstall = spawnSync(process.execPath, [INSTALLER_PATH], {
      cwd: nonGit,
      env: gitEnv,
      encoding: 'utf8',
    });
    assert.notEqual(failedInstall.status, 0);
    assert.ok(failedInstall.stderr.includes('Failed to install Git hooks'));

    // Full hook path: runs the real update script against fixtures and stages the result.
    const hookRepo = path.join(tmp, 'hook-repo');
    fs.mkdirSync(hookRepo, { recursive: true });
    execFileSync('git', ['init', '-q'], { cwd: hookRepo, env: gitEnv, stdio: 'ignore' });
    fs.cpSync(SCRIPTS_DIR, path.join(hookRepo, 'scripts', 'token-usage'), {
      recursive: true,
    });
    const hookInstall = spawnSync(process.execPath, [INSTALLER_PATH], {
      cwd: hookRepo,
      env: gitEnv,
      encoding: 'utf8',
    });
    assert.equal(hookInstall.status, 0, hookInstall.stderr);
    const installedHook = path.join(hookRepo, '.git', 'hooks', 'pre-commit');

    const codexHome = path.join(tmp, 'hook-codex');
    fs.mkdirSync(path.join(codexHome, 'sessions'), { recursive: true });
    const dbPath = path.join(tmp, 'hook-opencode.db');
    createOpenCodeDb(dbPath, [
      {
        id: 'oc-hook',
        directory: hookRepo,
        time_created: COUNTING_START_MS,
        tokens_input: 15,
        tokens_output: 5,
        tokens_reasoning: 0,
        tokens_cache_read: 0,
        tokens_cache_write: 0,
      },
    ]);
    writeCodexSession(codexHome, 'sessions/2026/12/27/hook.jsonl', {
      id: 'cx-hook',
      cwd: hookRepo,
      timestamp: '2026-12-25T03:00:00Z',
      tokenEvents: [{ input: 6, cached: 0, output: 4, reasoning: 0, total: 10 }],
    });

    const hookEnv = makeEnv(tmp, {
      OPENCODE_DB: dbPath,
      CODEX_HOME: codexHome,
      TOKEN_USAGE_NOW: NOW,
    });
    const hookRun = spawnSync(installedHook, [], {
      cwd: hookRepo,
      env: hookEnv,
      encoding: 'utf8',
    });
    assert.equal(hookRun.status, 0, hookRun.stderr);
    assert.equal(hookRun.stderr, '');

    const stagedTarget = path.join(hookRepo, 'src', 'data', 'ai-token-usage.json');
    assert.deepEqual(
      readJson(stagedTarget),
      makeExpectedData(NOW, [
        makeSource('opencode', 'OpenCode', 1, 15, 0, 5, 0),
        makeSource('codex', 'Codex', 1, 6, 0, 4, 0),
      ]),
    );
    const statusOutput = execFileSync('git', ['status', '--porcelain'], {
      cwd: hookRepo,
      env: hookEnv,
      encoding: 'utf8',
    });
    assert.match(statusOutput, /^A\s+src\/data\/ai-token-usage\.json$/m);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
