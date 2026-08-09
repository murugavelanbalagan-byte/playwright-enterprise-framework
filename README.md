# Playwright Enterprise Automation Framework

A compact, production-style test automation portfolio project built with **Playwright + TypeScript**. It demonstrates modern quality engineering practices across UI automation, API testing, CI/CD, reusable framework components, and failure diagnostics.

> This repository uses public demo applications and contains no proprietary code, test data, or employer information.

## What This Demonstrates

- Playwright + TypeScript automation
- Page Object Model and reusable components
- UI and API test coverage
- End-to-end workflow validation
- Positive and negative scenarios
- Parallel execution
- Retry strategy for CI
- Cross-browser execution
- Failure screenshots, videos, and traces
- HTML reporting
- GitHub Actions CI
- Externalized test configuration

## Tech Stack

- Playwright
- TypeScript
- Node.js
- GitHub Actions
- REST APIs

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── playwright.yml
├── pages/
│   ├── CartPage.ts
│   ├── CheckoutPage.ts
│   ├── InventoryPage.ts
│   └── LoginPage.ts
├── tests/
│   ├── api/
│   │   └── users.spec.ts
│   └── ui/
│       ├── checkout.spec.ts
│       └── login.spec.ts
├── utils/
│   └── testData.ts
├── .env.example
├── .gitignore
├── package.json
├── playwright.config.ts
└── README.md
```

## Test Scenarios

### UI

- Successful authentication
- Locked-user authentication failure
- Add product to cart
- Validate cart contents
- Complete checkout
- Validate order confirmation

### API

- Retrieve a user
- Create a user resource
- Validate a 404 response for an unknown resource

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Install Playwright browsers

```bash
npx playwright install
```

### 3. Run all tests

```bash
npm test
```

### 4. Run UI tests

```bash
npm run test:ui
```

### 5. Run API tests

```bash
npm run test:api
```

### 6. View the HTML report

```bash
npm run report
```

## CI/CD

The GitHub Actions workflow runs the full Playwright suite on pushes and pull requests to `main`.

The pipeline:

1. Checks out the repository
2. Configures Node.js
3. Installs dependencies
4. Installs Playwright browsers
5. Executes tests
6. Uploads the HTML test report as an artifact

## Quality Engineering Approach

The framework is intentionally designed around a few enterprise quality engineering principles:

**Fast feedback** — tests run in parallel and API coverage is used where UI interaction is unnecessary.

**Maintainability** — page-specific behavior is separated from test intent through reusable page objects.

**Layered validation** — UI and API checks demonstrate that quality should be validated at multiple layers rather than relying only on end-to-end tests.

**Actionable diagnostics** — screenshots, videos, traces, and HTML reports are retained when failures occur.

**CI-first execution** — automated tests execute consistently in GitHub Actions and produce reusable test artifacts.

**Risk-based automation** — the example suite favors important user workflows and representative negative scenarios rather than maximizing test count.

## Running Against Another Environment

Set the `BASE_URL` environment variable:

```bash
BASE_URL=https://example.com npm test
```

The included UI tests are written for SauceDemo, so page objects and assertions would need to be updated for a different application.

## Potential Extensions

This portfolio project can be extended with:

- Custom fixtures
- Authentication state reuse
- API client abstraction
- JSON schema validation
- Accessibility testing
- Visual comparison
- Docker execution
- Test tagging
- Environment-specific configuration
- Allure or other enterprise reporting
- Service virtualization
- AI-assisted test generation

## Portfolio Note

This repository is a demonstration project built against public test applications. Its structure and practices are intended to show framework design and quality engineering capabilities without reproducing any proprietary implementation.
