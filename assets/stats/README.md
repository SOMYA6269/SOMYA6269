# GitHub activity landscape

`activity.json` is a validated snapshot of GitHub's GraphQL `contributionCalendar` for SOMYA6269. It stores only the query window, date, daily contribution counts, contribution levels and weekdays. No tokens, repository names or private project details are stored.

`activity.svg` is generated from that snapshot:

- Desktop: one tile per calendar day, height `min(48, 8 + log2(count + 1) × 10)` for active days, and a flat tile for zero days. The contribution level determines the orange shade.
- Narrow layouts: exact monthly sums from the same daily records.
- Headline total and active days are calculated from the snapshot. Contributions are GitHub calendar activity, not a count of commits, users or shipped features.
- The visible date range and update date establish the snapshot's scope. The chart is static data, with no fake live animation or hardcoded achievements.

## Refresh

Run `node scripts/update-activity.cjs` from the repository root, with authenticated GitHub CLI access. The script requests the last 365 UTC calendar days, validates unique dates and the daily sum against GitHub's total, then rebuilds the SVG. A failed API query or invalid response fails before replacing the snapshot.

Offline regeneration: `node scripts/render-activity.cjs`.

Fixture import: `node scripts/update-activity.cjs --input path/to/graphql-response.json --date YYYY-MM-DD`.

The [GitHub Actions workflow](../../.github/workflows/activity-landscape.yml) schedules refreshes daily at 03:17 UTC (08:47 India time) and allows manual dispatch. It is restricted to SOMYA6269/SOMYA6269, uses GitHub's built-in token, pins checkout to its verified v7.0.1 commit, and commits only the two generated activity files when they change. It requires no third-party statistics service or personal token secret.
