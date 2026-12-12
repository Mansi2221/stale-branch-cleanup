# Stale Branch Cleanup

[![GitHub Marketplace](https://img.shields.io/badge/Marketplace-Stale%20Branch%20Cleanup-orange?style=flat-square&logo=github)](https://github.com/marketplace/actions/stale-branch-cleanup)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](LICENSE)

A GitHub Action that finds branches with no recent commits and optionally deletes them. Run on a schedule to keep your repo clean.

## Quick Start

```yaml
# .github/workflows/stale-branches.yml
name: Stale Branch Cleanup

on:
  schedule:
    - cron: '0 9 * * 1'  # Every Monday at 9am

permissions:
  issues: write
  contents: write

jobs:
  cleanup:
    runs-on: ubuntu-latest
    steps:
      - uses: Mansi2221/stale-branch-cleanup@v1
```

This creates a weekly issue listing all branches with no commits in the last 90 days.

## Delete Stale Branches

```yaml
- uses: Mansi2221/stale-branch-cleanup@v1
  with:
    delete: 'true'
    days: '60'
```

## Inputs

| Input | Description | Default |
|-------|-------------|---------|
| `github-token` | GitHub token | `${{ github.token }}` |
| `days` | Days since last commit to consider stale | `90` |
| `delete` | Delete stale branches | `false` |
| `protected-branches` | Branches to never delete | `main,master,develop,staging,production` |
| `create-issue` | Create issue with report | `true` |

## Outputs

| Output | Description |
|--------|-------------|
| `stale-branches` | JSON array of stale branch names |
| `deleted-branches` | JSON array of deleted branch names |

## How It Works

1. Lists all branches in the repository
2. Checks the last commit date on each branch
3. Skips protected and default branches
4. Reports stale branches in a GitHub issue
5. Optionally deletes them

## License

MIT
