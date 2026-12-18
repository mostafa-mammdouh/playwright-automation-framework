# Playwright storefront

Search for a product, change its quantity and check the guest checkout gate on Automation Exercise.

## Recorded GitHub Actions run

[18 checks passed, none failed or skipped](https://github.com/mostafa-mammdouh/playwright-automation-framework/actions/runs/50322581097) on 2026-12-18 UTC. Job duration including setup was 59s.

The authenticated checks use a fresh browser context. The test confirms the session survives a reload.

[CI report](report.html) · [Earlier local results](local-report.html) · [Screenshot](search.png) · [Workflow runs](https://github.com/mostafa-mammdouh/playwright-automation-framework/actions)

## Architecture

TypeScript fixtures inject a shop page object. Browser projects share product data and run independently. Authentication state stays in memory.

```mermaid
flowchart LR
Fixtures --> Shop --> Browser
Fixtures --> Request --> Catalog
```

## Run from repository root

Use Node 24. Set DEMO_EMAIL and DEMO_PASSWORD for a dedicated Automation Exercise demo account. Do not upload authenticated traces. BASE_URL selects a compatible demo host. Run npx playwright show-report after execution. Tests in tests/session.spec.ts only send the login to Automation Exercise. Recording is disabled for signed-in tests. CI exports only names, browser, duration and status.

```sh
npm ci && npx playwright install --with-deps && npm test
```

The workflow in .github/workflows runs on pushes and manual dispatch. Download its evidence artifact for that run. The checked-in report is a dated snapshot.

CI requires a complete run. A failed or skipped test fails the evidence check.
