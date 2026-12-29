import rawData from '../data/contributors.json';

export interface Contributor {
  displayName: string;
  handle?: string;
}

export interface ContributorsData {
  schemaVersion: 1;
  contributors: Contributor[];
}

const DATA_KEYS = ['schemaVersion', 'contributors'];
const ENTRY_KEYS = ['displayName', 'handle'];

function hasOnlyAllowedKeys(record: Record<string, unknown>, allowed: string[]): boolean {
  const keys = Object.keys(record);
  return keys.every((key) => allowed.includes(key));
}

/**
 * Validate the opt-in public credit list. Every person listed must have a
 * public display name (and optionally a handle) that a maintainer added after
 * verifying both the contribution and explicit consent.
 */
export function parseContributors(data: ContributorsData): Contributor[] {
  if (data === null || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error('Contributors data must be a JSON object.');
  }

  if (!hasOnlyAllowedKeys(data as unknown as Record<string, unknown>, DATA_KEYS)) {
    throw new Error('Contributors data contains an unexpected top-level key.');
  }

  if (data.schemaVersion !== 1) {
    throw new Error('Contributors schemaVersion must be 1.');
  }

  if (!Array.isArray(data.contributors)) {
    throw new Error('Contributors contributors must be an array.');
  }

  const seen = new Set<string>();
  const entries: Contributor[] = [];

  for (const rawEntry of data.contributors) {
    if (rawEntry === null || typeof rawEntry !== 'object' || Array.isArray(rawEntry)) {
      throw new Error('Each contributor entry must be an object.');
    }

    if (!hasOnlyAllowedKeys(rawEntry as unknown as Record<string, unknown>, ENTRY_KEYS)) {
      throw new Error('A contributor entry has an unexpected key; only displayName and handle are allowed.');
    }

    const displayName = typeof rawEntry.displayName === 'string' ? rawEntry.displayName.trim() : '';
    if (!displayName) {
      throw new Error('Every contributor entry needs a non-empty displayName.');
    }

    const loweredName = displayName.toLowerCase();
    if (seen.has(loweredName)) {
      throw new Error(`Duplicate contributor display name: ${displayName}.`);
    }
    seen.add(loweredName);

    const entry: Contributor = { displayName };

    if (rawEntry.handle !== undefined) {
      const handle = typeof rawEntry.handle === 'string' ? rawEntry.handle.trim() : '';
      if (!handle) {
        throw new Error(`Contributor ${displayName} has an empty handle.`);
      }

      const loweredHandle = handle.toLowerCase();
      if (seen.has(loweredHandle)) {
        throw new Error(`Duplicate contributor handle: ${handle}.`);
      }
      seen.add(loweredHandle);
      entry.handle = handle;
    }

    entries.push(entry);
  }

  return entries;
}

export const contributors = parseContributors(rawData as unknown as ContributorsData);
