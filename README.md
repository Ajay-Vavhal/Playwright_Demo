# Playwright Automation Project

A Playwright Test automation project written in TypeScript. It includes sample tests for browser navigation, assertions, page hooks, frames, login flows, and multiple tabs.

## Project Overview

- Test framework: Playwright Test
- Language: TypeScript
- Browser project: Chromium (Desktop Chrome)
- Test directory: `tests/`
- HTML reporter: `playwright-report/`
- Runtime test artifacts: `test-results/`
- Fully parallel execution: Enabled
- Trace collection: On the first retry

The project uses `@playwright/test` 1.65.1 and requires Node.js 20 or newer.

## Test Coverage

| File | Coverage |
| --- | --- |
| `tests/example.spec.ts` | Checks the Playwright documentation page title and navigation to the Installation page. |
| `tests/config.spec.ts` | Demonstrates `beforeAll`, `afterAll`, `beforeEach`, `afterEach`, and basic assertions. |
| `tests/frames.spec.ts` | Navigates the Oracle Java documentation and interacts with nested frames. |
| `tests/login.spec.ts` | Tests successful and unsuccessful login flows against the OrangeHRM demo site. |
| `tests/multipleTab.spec.ts` | Opens a second tab, fills a form, closes it, and logs in on the original tab. |

Several tests depend on public demo or documentation websites. Their availability and UI can affect test results.

## Setup

1. Install Node.js 20 or newer.
2. From the project directory, install dependencies:

```powershell
npm ci
```

3. Install the Chromium browser used by this project:

```powershell
npx playwright install chromium
```

## Running Tests

Run the complete suite:

```powershell
npx playwright test
```

Run a specific file:

```powershell
npx playwright test tests/login.spec.ts
npx playwright test tests/frames.spec.ts
npx playwright test tests/multipleTab.spec.ts
```

Run a test by title:

```powershell
npx playwright test -g "login test case"
```

Run in headed mode:

```powershell
npx playwright test --headed
```

Run in Playwright debug mode:

```powershell
npx playwright test --debug
```

View the HTML report:

```powershell
npx playwright show-report
```

List discovered tests without executing them:

```powershell
npx playwright test --list
```

## Configuration

`playwright.config.ts` defines the shared test configuration:

- Test discovery: `tests/`
- Browser: Chromium desktop
- Parallel execution: Enabled
- Retries: 2 in CI, 0 locally
- Workers: 1 in CI, Playwright default locally
- Reporter: HTML
- Trace: Collected on the first retry
- Firefox, WebKit, mobile, and branded-browser projects are currently commented out

In CI, the configuration also enables `forbidOnly`, preventing committed `test.only` usage.

**Current test filtering note:** `tests/config.spec.ts` uses `test.describe.only()`. This limits local execution to that suite while the statement remains in the file. Remove `.only` to run every project test.

## Test Artifacts

- `playwright-report/` contains the HTML test report.
- `test-results/` contains execution artifacts such as failures and traces.
- Both directories are ignored by Git.
- A trace from a failed first attempt is available for the local HTML report when the test retries.

## Writing a New Test

Create a TypeScript file under `tests/` with a `.spec.ts` extension:

```typescript
import { test, expect } from '@playwright/test';

test('example test', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example Domain/);
});
```

Run only the new file:

```powershell
npx playwright test tests/example.spec.ts
```

## Useful Playwright Commands

```powershell
npx playwright test --project=chromium
npx playwright test --workers=1
npx playwright test --retries=2
npx playwright codegen
npx playwright install --with-deps chromium
```

## Repository Structure

```text
.
|-- tests/
|   |-- config.spec.ts
|   |-- example.spec.ts
|   |-- frames.spec.ts
|   |-- login.spec.ts
|   `-- multipleTab.spec.ts
|-- package.json
|-- package-lock.json
|-- playwright.config.ts
|-- playwright-report/       # Generated HTML report
|-- test-results/            # Generated execution artifacts
`-- README.md
```
