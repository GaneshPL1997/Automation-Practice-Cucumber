const { BeforeAll, AfterAll, Before, After, Status } = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');
const fs = require('fs');

let browser;

BeforeAll(async function () {
  // Headed by default; run `npm run test:headless` for headless
  browser = await chromium.launch({ headless: process.env.HEADLESS === 'true' });
  fs.mkdirSync('reports/screenshots', { recursive: true });
});

Before(async function () {
  this.context = await browser.newContext();
  this.page = await this.context.newPage();
});

After(async function (scenario) {
  if (scenario.result.status === Status.FAILED) {
    const name = scenario.pickle.name.replace(/[^a-z0-9]+/gi, '_');
    const img = await this.page.screenshot({ path: `reports/screenshots/${name}.png` });
    this.attach(img, 'image/png');
  }
  await this.context.close();
});

AfterAll(async function () {
  await browser.close();
});
