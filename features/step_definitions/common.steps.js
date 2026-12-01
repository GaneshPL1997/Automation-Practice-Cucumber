const { Given, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

const URL = 'https://testautomationpractice.blogspot.com/';

Given('I open the practice website', async function () {
  await this.page.goto(URL);
});

Then('the page title should match {string}', async function (title) {
  await expect(this.page).toHaveTitle(new RegExp(title, 'i'));
});

Then('the page should have more than {int} links', async function (count) {
  expect(await this.page.locator('a').count()).toBeGreaterThan(count);
});

Then('the {string} link should be visible', async function (name) {
  await expect(this.page.getByRole('link', { name }).first()).toBeVisible();
});
