# Web Automation Testing Framework (Playwright + JavaScript)

Professional Playwright framework using **Page Object Model (POM)** with:

- Cross-browser runs: **Chromium (Chrome)**, **Firefox**, **Edge**
- HTML reporting (`playwright-report/`)
- Screenshots on failure (`screenshots/`) + attachments in report
- Traces / videos retained on failure (`test-results/`)
- CI ready (GitHub Actions)

## Folder Structure

```text
qa-automation-framework/
├── tests/
├── pages/
├── utils/
├── screenshots/
├── test-results/
├── playwright-report/
├── playwright.config.js
├── package.json
└── README.md
```

## Setup

```bash
npm install
```

Create a local `.env` (or use defaults) by copying:

```bash
copy .env.example .env
```

## Run Tests

```bash
npm test
```

Run a specific browser:

```bash
npm run test:edge
```

Open the HTML report:

```bash
npm run report
```

## Demo App Under Test

Defaults target `BASE_URL=https://practice.expandtesting.com` with demo login credentials.
Override via `.env` if you want to point the framework at your own app.

Environment variables used:

- `BASE_URL`
- `APP_USERNAME`
- `APP_PASSWORD`

