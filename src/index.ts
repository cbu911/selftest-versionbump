// Dynamic version composer for the IT builder self-test target.
//
// Returns "<semver>+<short-sha>" when invoked inside a git working tree,
// or just "<semver>" as a fallback (no git binary, no .git directory,
// detached repo with no commits, etc.). Never throws.
//
// Source SPEC: SPEC-selftest-versionbump-W1 (FR-1..FR-5).

import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

interface PackageManifest {
  version: string;
}

function readPackageVersion(): string {
  // FR-1: read version from package.json at runtime, not as a compile-time literal.
  const here = dirname(fileURLToPath(import.meta.url));
  const pkgPath = resolve(here, '..', 'package.json');
  const raw = readFileSync(pkgPath, 'utf8');
  const pkg = JSON.parse(raw) as PackageManifest;
  return pkg.version;
}

function readShortSha(): string | null {
  // FR-2 + FR-3: ask git for the short SHA; on any failure, return null
  // so the caller falls back to version-only output.
  try {
    const r = spawnSync('git', ['rev-parse', '--short', 'HEAD'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    if (r.status !== 0) return null;
    const sha = r.stdout.trim();
    return /^[0-9a-f]{7,}$/.test(sha) ? sha : null;
  } catch {
    return null;
  }
}

export function getVersion(): string {
  // FR-4: signature unchanged. FR-5: composed format matches the regex.
  const version = readPackageVersion();
  const sha = readShortSha();
  return sha ? `${version}+${sha}` : version;
}

if (process.argv[1]?.endsWith('index.ts') || process.argv[1]?.endsWith('index.js')) {
  console.log(getVersion());
}
