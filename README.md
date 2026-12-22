# XYZ Bank Playwright UI Automation

An end-to-end UI automation project written in TypeScript with Playwright Test. The suite exercises the XYZ Bank sample application for customer and bank-manager workflows, including login, account operations, customer management, deposits, withdrawals, and transactions.

Application under test:

`https://globalsqa.com/angularJs-protractor/BankingProject/#/login`

## Prerequisites

- Node.js
- npm
- A Playwright-supported browser

## Installation

```powershell
npm install
npx playwright install
```

Use `npx playwright install chromium` instead if Chromium is the only required browser.

## Running the tests

```powershell
# Run the complete test suite
npm test

# Run all tests in headed mode
npx playwright test --headed

# Run one test file
npx playwright test tests/bank-customer.spec.ts

# Run tests with the smoke tag
npx playwright test --grep @smoke

# Run TypeScript validation
npm run build

# Open the most recent HTML report
npx playwright show-report
```

## Project structure

```text
.
|-- page-objects/
|   |-- base-page.ts                 # Shared page navigation behavior
|   |-- default-layout.ts            # Shared header and Home controls
|   |-- home-page.ts                 # XYZ Bank login-page elements
|   |-- bank-manager/                # Bank-manager pages and layouts
|   `-- customer/                    # Customer login, account, and transaction pages
|-- tests/
|   |-- home.spec.ts                 # Home-page smoke checks
|   |-- smoke.spec.ts                # Tagged smoke and login checks
|   |-- bank-manager.spec.ts         # Customer creation and account-management tests
|   |-- bank-customer.spec.ts        # Deposit, withdrawal, and transaction tests
|   `-- cleanup-teardown.ts          # Cleanup work for the teardown project
|-- global-setup.ts                  # Runs once before the test run
|-- global-teardown.ts               # Runs once after the test run
|-- playwright.config.ts             # Test, browser, reporter, retry, and project settings
|-- package.json                     # npm scripts and dependencies
`-- package-lock.json                # Reproducible npm dependency versions
```

Generated directories such as `test-results/`, `playwright-report/`, and `blob-report/` are ignored by Git.

## Page Object Model

The project uses the Page Object Model (POM) to keep locators and page behavior separate from test assertions.

### Inheritance

The POM hierarchy builds progressively more specific page abstractions:

1. `BasePage`
   - Stores the Playwright `Page`.
   - Stores the page URL.
   - Provides `goToPage()` and `goToHomePage()` navigation methods.
2. `DefaultLayout`
   - Extends `BasePage`.
   - Defines shared elements such as the Home button and application heading.
3. Feature page objects
   - Extend `DefaultLayout` or `BasePage`.
   - Define locators and feature-specific elements for home, bank-manager, or customer pages.

For example, `HomePage` extends `DefaultLayout` and exposes locators for the Customer Login and Bank Manager Login buttons:

```typescript
const homePage = new HomePage(page);
await homePage.goToHomePage();
await homePage.customerLoginButton.click();
```

### POM conventions

- Page locators are declared as `readonly` properties in page classes.
- Browser interactions remain in spec helpers or page methods.
- Tests import page objects and assert application behavior.
- Shared locators and navigation belong in `BasePage` or `DefaultLayout`.
- Customer and bank-manager locators are organized in separate directories.
- `faker` is used in bank-manager tests to generate unique customer names and postal codes.

The general test flow is:

```text
Test spec
  -> instantiate a Page Object
  -> navigate or interact through the Page Object
  -> assert the resulting UI state in the spec
```

## `playwright.config.ts`

The Playwright configuration is defined with `defineConfig` and is split into test behavior and browser projects.

### Assertions

```typescript
expect: {
  timeout: 8000
}
```

Playwright assertions wait up to 8 seconds before reporting a failure.

### Test discovery

```typescript
testDir: './tests'
```

Tests are discovered below the `tests/` directory.

### Parallel execution

```typescript
fullyParallel: true
```

Test files and tests that are safe for isolation can run in parallel.

```typescript
workers: process.env.CI ? 1 : undefined
```

- Local runs use Playwright's default worker selection.
- CI runs use one worker for more predictable and resource-efficient execution.

### Retries

```typescript
retries: process.env.CI ? 2 : 0
```

Tests are retried twice in CI and are not automatically retried during local runs.

### Reporting

```typescript
reporter: 'html'
```

Playwright generates an HTML report after a run. Open it with `npx playwright show-report`.

### Tracing

```typescript
use: {
  trace: 'on-first-retry'
}
```

Trace recording starts when a test is retried. A trace can help investigate failed CI tests while avoiding trace overhead for passing first attempts.

### Global setup and teardown

```typescript
globalSetup: require.resolve('./global-setup.ts')
globalTeardown: require.resolve('./global-teardown.ts')
```

Global setup runs once before the suite, and global teardown runs once after the suite. Both currently contain logging placeholders that can be expanded for environment initialization or cleanup.

### Playwright projects

The configuration defines four projects:

| Project | Purpose |
| --- | --- |
| `teardown` | Runs `cleanup-teardown.ts` as the teardown test |
| `smoke-test` | Matches `smoke.spec.ts`; performs smoke checks |
| `regression` | Runs with Desktop Chrome and depends on `smoke-test` |
| `chromium` | Runs tests with the Desktop Chrome device profile |

The regression project does not define an explicit test match, so it runs the suite files below `testDir` that are not excluded by project-specific matches. It depends on `smoke-test`, meaning Playwright should run the smoke project before regression tests.

The smoke project declares the teardown project, so `cleanup-teardown.ts` is run as cleanup after the smoke project when the dependency/teardown relationship is used by the run.

All browser projects use the Playwright Desktop Chrome profile where `use` is defined, while the teardown and smoke projects can run their specific test matches without repeating that browser profile.
