# 0004. CI and security scanning

- Status: Accepted
- Date: 2026-12-09

## Context

The repo had no CI. A public package needs automated checks and visibility into vulnerable or tampered dependencies and workflows.

## Decision

- `ci.yml` runs on push to `main` and on pull requests: Node 24, `npm ci`, `npm run check`, `npm audit`; a
  `dependency-review` job runs on pull requests. Permissions are `contents: read`.
- `codeql.yml`: CodeQL on push to `main`, pull requests and weekly.
- Every GitHub Action is pinned by commit SHA with a `# vX.Y.Z` comment; Dependabot bumps SHA and comment together.

## Consequences

- Action upgrades arrive as Dependabot PRs.
- `npm audit` can fail CI on a new high or critical advisory without a code change.
