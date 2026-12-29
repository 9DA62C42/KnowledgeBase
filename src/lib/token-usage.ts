import rawData from '../data/ai-token-usage.json';

export interface TokenSource {
  id: string;
  label: string;
  sessions: number;
  inputTokens: number;
  cachedInputTokens: number;
  outputTokens: number;
  reasoningTokens: number;
  totalTokens: number;
}

export interface TokenUsageData {
  schemaVersion: 2;
  scope: 'project-attributed';
  unit: 'tokens';
  countingStart: string;
  countingStartLocal: string;
  generatedAt: string;
  methodologyVersion: 1;
  sources: TokenSource[];
  totalSessions: number;
  totalTokens: number;
}

export interface TokenUsageSummary {
  state: 'empty' | 'recorded';
  countingStart: string;
  countingStartLocal: string;
  generatedAt: string;
  sources: TokenSource[];
  totalSessions: number;
  totalTokens: number;
}

const UTC_TIMESTAMP_PATTERN = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/;
const SOURCE_ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9_-]*$/;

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
] as const;

const SOURCE_KEYS = [
  'id',
  'label',
  'sessions',
  'inputTokens',
  'cachedInputTokens',
  'outputTokens',
  'reasoningTokens',
  'totalTokens',
] as const;

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isValidUtcTimestamp(value: string): boolean {
  if (!UTC_TIMESTAMP_PATTERN.test(value)) return false;

  const parsed = new Date(value);
  return (
    !Number.isNaN(parsed.getTime()) &&
    `${parsed.toISOString().slice(0, 19)}Z` === value
  );
}

function assertExactKeys(
  value: Record<string, unknown>,
  allowedKeys: readonly string[],
  context: string,
): void {
  const allowed = new Set(allowedKeys);
  for (const key of allowedKeys) {
    if (!Object.prototype.hasOwnProperty.call(value, key)) {
      throw new Error(`${context} is missing required key: ${key}.`);
    }
  }
  for (const key of Object.keys(value)) {
    if (!allowed.has(key)) {
      throw new Error(`${context} has unexpected key: ${key}.`);
    }
  }
}

function assertNonEmptyString(value: unknown, context: string): string {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`${context} must be a non-empty string.`);
  }
  return value;
}

function assertNonNegativeSafeInteger(value: unknown, context: string): number {
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < 0) {
    throw new Error(`${context} must be a nonnegative safe integer.`);
  }
  return value;
}

/**
 * Validate the schemaVersion 2 aggregate file and turn it into a renderable summary.
 * Throws descriptive errors for unexpected keys, malformed timestamps, invalid token
 * counts, broken subset invariants, duplicate sources, or mismatched totals.
 */
export function toTokenUsageSummary(data: unknown): TokenUsageSummary {
  if (!isPlainObject(data)) {
    throw new Error('AI token usage data must be a JSON object.');
  }

  assertExactKeys(data, TOP_LEVEL_KEYS, 'AI token usage data');

  if (data.schemaVersion !== 2) {
    throw new Error('AI token usage schemaVersion must be 2.');
  }

  if (data.scope !== 'project-attributed') {
    throw new Error('AI token usage scope must be "project-attributed".');
  }

  if (data.unit !== 'tokens') {
    throw new Error('AI token usage unit must be "tokens".');
  }

  if (typeof data.countingStart !== 'string' || !isValidUtcTimestamp(data.countingStart)) {
    throw new Error(
      'AI token usage countingStart must be a real UTC timestamp in YYYY-MM-DDTHH:MM:SSZ form.',
    );
  }

  const countingStartLocal = assertNonEmptyString(
    data.countingStartLocal,
    'AI token usage countingStartLocal',
  );

  if (typeof data.generatedAt !== 'string' || !isValidUtcTimestamp(data.generatedAt)) {
    throw new Error(
      'AI token usage generatedAt must be a real UTC timestamp in YYYY-MM-DDTHH:MM:SSZ form.',
    );
  }

  if (Date.parse(data.generatedAt) < Date.parse(data.countingStart)) {
    throw new Error('AI token usage generatedAt cannot be earlier than countingStart.');
  }

  if (data.methodologyVersion !== 1) {
    throw new Error('AI token usage methodologyVersion must be 1.');
  }

  if (!Array.isArray(data.sources)) {
    throw new Error('AI token usage sources must be an array.');
  }

  const seenIds = new Set<string>();
  const sources: TokenSource[] = [];
  let computedSessions = 0;
  let computedTokens = 0;

  data.sources.forEach((rawSource, index) => {
    const context = `AI token usage source at index ${index}`;
    if (!isPlainObject(rawSource)) {
      throw new Error(`${context} must be an object.`);
    }

    assertExactKeys(rawSource, SOURCE_KEYS, context);

    const id = assertNonEmptyString(rawSource.id, `${context} id`);
    if (!SOURCE_ID_PATTERN.test(id)) {
      throw new Error(`${context} id contains unsupported characters.`);
    }

    const normalizedId = id.toLowerCase();
    if (seenIds.has(normalizedId)) {
      throw new Error(`Duplicate AI token usage source id: ${id}.`);
    }
    seenIds.add(normalizedId);

    const label = assertNonEmptyString(rawSource.label, `${context} label`);
    const sessions = assertNonNegativeSafeInteger(rawSource.sessions, `${context} sessions`);
    const inputTokens = assertNonNegativeSafeInteger(
      rawSource.inputTokens,
      `${context} inputTokens`,
    );
    const cachedInputTokens = assertNonNegativeSafeInteger(
      rawSource.cachedInputTokens,
      `${context} cachedInputTokens`,
    );
    const outputTokens = assertNonNegativeSafeInteger(
      rawSource.outputTokens,
      `${context} outputTokens`,
    );
    const reasoningTokens = assertNonNegativeSafeInteger(
      rawSource.reasoningTokens,
      `${context} reasoningTokens`,
    );
    const totalTokens = assertNonNegativeSafeInteger(
      rawSource.totalTokens,
      `${context} totalTokens`,
    );

    if (cachedInputTokens > inputTokens) {
      throw new Error(`${context} cachedInputTokens cannot exceed inputTokens.`);
    }

    if (reasoningTokens > outputTokens) {
      throw new Error(`${context} reasoningTokens cannot exceed outputTokens.`);
    }

    if (totalTokens !== inputTokens + outputTokens) {
      throw new Error(`${context} totalTokens must equal inputTokens + outputTokens.`);
    }

    if (sessions === 0 && totalTokens === 0) {
      throw new Error(`${context} must report at least one session or positive tokens.`);
    }

    computedSessions += sessions;
    computedTokens += totalTokens;
    if (!Number.isSafeInteger(computedSessions) || !Number.isSafeInteger(computedTokens)) {
      throw new Error('AI token usage totals exceed the safe integer range.');
    }

    sources.push({
      id,
      label,
      sessions,
      inputTokens,
      cachedInputTokens,
      outputTokens,
      reasoningTokens,
      totalTokens,
    });
  });

  const totalSessions = assertNonNegativeSafeInteger(data.totalSessions, 'totalSessions');
  const totalTokens = assertNonNegativeSafeInteger(data.totalTokens, 'totalTokens');

  if (totalSessions !== computedSessions) {
    throw new Error('AI token usage totalSessions must equal the sum of source sessions.');
  }

  if (totalTokens !== computedTokens) {
    throw new Error('AI token usage totalTokens must equal the sum of source totalTokens.');
  }

  return {
    state: sources.length > 0 ? 'recorded' : 'empty',
    countingStart: data.countingStart,
    countingStartLocal,
    generatedAt: data.generatedAt,
    sources,
    totalSessions,
    totalTokens,
  };
}

function isChineseLocale(locale: string): boolean {
  return locale.toLowerCase().startsWith('zh');
}

export function formatUtcDate(value: string, locale = 'en-US'): string {
  const datePart = value.length > 10 ? value.slice(0, 10) : value;
  const formatted = new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${datePart}T00:00:00Z`));

  return isChineseLocale(locale) ? `${formatted}（UTC）` : `${formatted} (UTC)`;
}

export function formatUtcTimestamp(value: string, locale = 'en-US'): string {
  const formatted = new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
    timeZone: 'UTC',
  }).format(new Date(value));

  return isChineseLocale(locale) ? `${formatted}（UTC）` : `${formatted} UTC`;
}

export function formatUtcDateTime(value: string, locale = 'en-US'): string {
  return formatUtcTimestamp(value, locale);
}

export function formatTokenCount(value: number, locale = 'en-US'): string {
  return new Intl.NumberFormat(locale).format(value);
}

export const tokenUsage = toTokenUsageSummary(rawData as unknown);
