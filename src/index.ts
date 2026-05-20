// Trivial CLI for the IT builder self-test target.
//
// Today: prints a hardcoded version string. The builder skill will replace
// this with a dynamic version composed from package.json#version + the
// current git short SHA — that's the W1 workstream.

export function getVersion(): string {
  return '0.0.1';
}

if (process.argv[1]?.endsWith('index.ts') || process.argv[1]?.endsWith('index.js')) {
  console.log(getVersion());
}
