# Web Automation Testing Framework (Playwright + JavaScript)

A professional Playwright framework for **UI end-to-end testing** using the **Page Object Model (POM)**. It supports cross-browser execution, reusable page components, HTML reporting, and failure artifacts (screenshots, traces, and videos).

## Features

- Cross-browser testing: **Chromium (Chrome)**, **Firefox**, **Edge**
- POM architecture (`pages/` + `tests/`)
- HTML test report (`playwright-report/`)
- Screenshot capture on failure (`screenshots/`)
- Trace + video artifacts on failure (`test-results/`)
- Configurable via environment variables (`.env`)
- CI workflow for GitHub Actions

## Project Structure

```text
qa-automation-framework/
├── tests/                     # Test specs (login/signup/dashboard)
├── pages/                     # Page Objects (selectors + actions)
├── utils/                     # Helpers + test data
├── screenshots/              # Screenshot files captured on failures
├── test-results/            # Playwright artifacts (trace/videos)
├── playwright-report/      # HTML report (generated)
├── playwright.config.js
├── package.json
├── .env.example
└── README.md
```

## Prerequisites

- Node.js (LTS recommended)
- npm
- Browsers will be downloaded automatically by Playwright (`npx playwright install`)

## Setup (First Time)

```bash
cd "s:\xampp\htdocs\QA-project\qa-automation-framework"
npm install
```

### Configure Environment (recommended)

Copy the example env file:

```bash
copy .env.example .env
```

Edit `.env` values:
- `BASE_URL` (e.g., `https://your-app.com`)
- `APP_USERNAME`
- `APP_PASSWORD`

> Note: Framework defaults to the demo site `https://practice.expandtesting.com` if `BASE_URL` is not set.

## Run Tests

### Run all tests (cross-browser)

```bash
npm test
```

### Run in a single browser

```bash
npm run test:chromium
npm run test:firefox
npm run test:edge
```

### Run headed (visible browser window)

```bash
npm run test:headed
```

### Open Playwright Test UI (interactive)

```bash
npm run test:ui
```

## View the Report (UI)

After running tests, open the HTML report:

```bash
npm run report
```

This opens:
- `playwright-report/index.html`

## Understand what is being tested

The current specs are **functional UI tests** for a login/signup/logout flow:

- `tests/login.spec.js`
  - Valid login succeeds
  - Invalid login shows error message
  - Empty fields show an error message
- `tests/signup.spec.js`
  - Register with valid data
  - Mismatched confirm password shows validation message
- `tests/dashboard.spec.js`
  - Login -> secure area visible
  - Logout works

The app under test is controlled by:
- `playwright.config.js` (`baseURL`)
- `pages/*.js` (`goto('/login')`, `goto('/register')`, and the element selectors/actions)

## Adding a New Test

1) Create a new spec in `tests/` (example: `profile.spec.js`)
2) Add/extend a Page Object in `pages/` (example: `ProfilePage.js`)
3) Use role-based locators (preferred) and assertions on visible UI states

Example flow:
- `page.goto()` (or a `pageObject.goto()`)
- `pageObject.action(...)`
- `expect(...)` for UI confirmation

## Debugging Failures

When a test fails, you’ll typically see:
- A screenshot in `screenshots/`
- A trace/video in `test-results/`

To inspect a trace, open it with Playwright:

```bash
npx playwright show-trace test-results/<test-folder>/trace.zip
```

## GitHub Actions (CI)

The workflow is in:
- `.github/workflows/playwright.yml`

It runs tests on pushes/PRs and uploads the HTML report and screenshots as build artifacts.


