# Contributing to Syncy Care

Syncy Care is an MIT-licensed synthetic-data demonstration, not a clinical system. Contributions must never include real patient data, credentials or clinical claims.

## Local setup

Install Node.js 22 or newer, fork and clone the repository, then run:

```sh
npm run check
npm start
```

Open http://127.0.0.1:3000. No dependency installation or AWS account is needed for the default demo.

## First contribution

Pick an open issue, discuss the scope there, create a branch, and make a focused change. A useful first contribution is a documentation correction or a regression test for an existing synthetic scenario. Run `npm run check` before opening a PR. Include the issue number, behavior changed, test evidence and known limitations. Do not claim tests passed unless executed.

## Review expectations

Preserve source attribution, refusal boundaries and the synthetic-data restriction. Do not weaken tests to make a change pass. Keep unrelated refactors separate. New model integrations must fail closed and must not make clinical decisions. Maintainers may request changes before merging. External contributions are welcome; review and merge are not guaranteed.

By contributing, you agree to license your contribution under the repository MIT license.
