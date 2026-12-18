# Playwright storefront

These tests follow a guest from product search to checkout on Automation Exercise. They also verify that a returning customer stays signed in when a new browser context restores their session.

## Recorded GitHub Actions run

[24 checks passed, none failed or skipped](https://github.com/mostafa-mammdouh/playwright-automation-framework/actions/runs/50327685989) on 2026-12-18 UTC. Job duration including setup was 76s.

Each browser runs eight tests. A guest adds three tops and reloads the cart to check the quantity and price. Another guest removes the last item and checks that it stays gone after a refresh.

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
