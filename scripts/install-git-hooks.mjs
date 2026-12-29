#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const SOURCE_HOOK = fileURLToPath(new URL('./git-hooks/pre-commit', import.meta.url));

export function installGitHooks({ cwd = process.cwd() } = {}) {
  let repoRoot;
  try {
    repoRoot = execFileSync('git', ['rev-parse', '--show-toplevel'], {
      cwd,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    }).trim();
  } catch (error) {
    const detail = error && error.stderr ? String(error.stderr).trim() : error.message;
    throw new Error(`could not resolve Git repository root (${detail}).`);
  }

  if (!repoRoot) {
    throw new Error('could not resolve Git repository root.');
  }

  let hooksPathOutput;
  try {
    hooksPathOutput = execFileSync('git', ['rev-parse', '--git-path', 'hooks'], {
      cwd: repoRoot,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    }).trim();
  } catch (error) {
    const detail = error && error.stderr ? String(error.stderr).trim() : error.message;
    throw new Error(`could not resolve Git hooks directory (${detail}).`);
  }

  if (!hooksPathOutput) {
    throw new Error('could not resolve Git hooks directory.');
  }

  const hooksDirectory = path.isAbsolute(hooksPathOutput)
    ? hooksPathOutput
    : path.resolve(repoRoot, hooksPathOutput);

  if (!fs.existsSync(SOURCE_HOOK)) {
    throw new Error(`hook source is missing: ${SOURCE_HOOK}`);
  }

  fs.mkdirSync(hooksDirectory, { recursive: true });

  const destination = path.join(hooksDirectory, 'pre-commit');
  try {
    fs.copyFileSync(SOURCE_HOOK, destination);
    fs.chmodSync(destination, 0o755);
  } catch (error) {
    throw new Error(`could not install ${destination} (${error.message}).`);
  }

  return destination;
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
  try {
    const destination = installGitHooks();
    process.stdout.write(`Installed Git pre-commit hook at ${destination}\n`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    process.stderr.write(`Failed to install Git hooks: ${message}\n`);
    process.exitCode = 1;
  }
}
