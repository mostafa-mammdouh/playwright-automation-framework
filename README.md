# Playwright storefront

Search for a product, change its quantity and check the guest checkout gate on Automation Exercise.

## Recorded local run

2026-12-18 · 10 passed · 0 failed · 2 skipped · 23.91s

Chromium and WebKit · Product list API · Two account checks skipped

[Execution report](report.html) · [Screenshot](search.png) · [Workflow runs](https://github.com/mostafa-mammdouh/playwright-automation-framework/actions)

## Architecture

TypeScript fixtures inject a shop page object. Browser projects share product data and run independently. Authentication state stays in memory.

```mermaid
flowchart LR
Fixtures --> Shop --> Browser
Fixtures --> Request --> Catalog
```

## Run from repository root

Use Node 24. Set DEMO_EMAIL and DEMO_PASSWORD for a dedicated Automation Exercise demo account. Do not upload authenticated traces. BASE_URL selects a compatible demo host. Run npx playwright show-report after execution. Firefox is configured. Local Firefox content processes crashed with signal 11 after a read-only uid_map error. The two-engine report excludes that failed launch.

```sh
npm ci && npx playwright install --with-deps && npm test
```

The workflow in .github/workflows runs on pushes and manual dispatch. Download its evidence artifact for that run. The checked-in report is a dated snapshot.
