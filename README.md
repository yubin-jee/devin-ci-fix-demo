# Devin CI Fix Demo

Demo repository for testing [Devin's auto-fix CI GitHub Action](https://docs.devin.ai/use-cases/gallery/api-github-actions-ci-fix).

## What's in here

A small Node.js utility library with:
- **Math utilities** — add, subtract, multiply, divide, factorial, isPrime
- **String utilities** — capitalize, reverse, isPalindrome, camelToSnake, truncate
- **Array utilities** — unique, chunk, flatten, sum, average

## CI Pipeline

The CI workflow (`.github/workflows/ci.yml`) runs three jobs on every PR:
- **test** — runs Jest test suite
- **lint** — runs ESLint
- **typecheck** — runs TypeScript compiler in check mode

## Devin Auto-Fix

The auto-fix workflow (`.github/workflows/devin-ci-fix.yml`) listens for CI failures on PRs and automatically triggers a Devin session to diagnose and fix the issue.

It only triggers for `test`, `lint`, and `typecheck` failures — not infrastructure issues.

### Setup

1. Add `DEVIN_API_KEY` and `DEVIN_ORG_ID` as GitHub Actions secrets
2. Open a PR with failing code — Devin will automatically attempt a fix

## Local Development

```bash
npm install
npm test
npm run lint
npm run typecheck
```
