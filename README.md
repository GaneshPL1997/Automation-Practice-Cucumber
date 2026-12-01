# Playwright + Cucumber (JavaScript)

Tests for https://testautomationpractice.blogspot.com/

## Setup
```bash
npm install
npx playwright install chromium
```

## Run
```bash
npm test                      # all features, headed browser
npm run test:headless         # headless
npm run test:smoke            # only @smoke scenarios
npx cucumber-js features/form.feature        # one feature
npx cucumber-js --name "Drag and drop"       # one scenario by name
```

Report: `reports/cucumber-report.html` (failure screenshots are embedded and saved in `reports/screenshots/`).

## Structure
```
features/
  *.feature                 # Gherkin scenarios
  step_definitions/*.js     # step implementations
  support/world.js          # shared state (page, context)
  support/hooks.js          # browser launch / close, screenshot on failure
cucumber.js                 # Cucumber config
```
